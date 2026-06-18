const express = require('express');
const router = express.Router();
const { query } = require('../db/pool');
const { verifyToken, requireCustomer, requireArtisan } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

router.use(verifyToken);

router.post('/', requireCustomer, [
  body('artisan_id').isUUID(),
  body('scheduled_date').isDate(),
  body('scheduled_time').notEmpty()
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { artisan_id, scheduled_date, scheduled_time, job_note } = req.body;

  try {
    const { rows } = await query(`
      INSERT INTO bookings (customer_id, artisan_id, scheduled_date, scheduled_time, job_note)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `, [req.user.id, artisan_id, scheduled_date, scheduled_time, job_note]);
    
    // Create notification for artisan
    await query(`
      INSERT INTO notifications (user_id, title, body, type)
      VALUES ($1, $2, $3, $4)
    `, [artisan_id, 'New Booking Request', 'You have a new booking request for ' + scheduled_date, 'booking']);

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { status } = req.query;
    let q = '';
    const params = [req.user.id];
    let paramIndex = 2;

    if (req.user.user_type === 'customer') {
      q = `
        SELECT b.id, b.scheduled_date as date, b.scheduled_time as time, b.status, b.job_note as note,
               u.full_name as artisan_name, a.service_name as artisan_service, u.trust_score as artisan_trust_score, u.is_verified as artisan_is_verified, a.id as artisan_id
        FROM bookings b
        JOIN artisans a ON b.artisan_id = a.id
        JOIN users u ON a.id = u.id
        WHERE b.customer_id = $1
      `;
    } else {
      q = `
        SELECT b.id, b.scheduled_date as date, b.scheduled_time as time, b.status, b.job_note as note, b.amount as price,
               u.full_name as customer_name, u.phone as customer_phone, u.state as location
        FROM bookings b
        JOIN users u ON b.customer_id = u.id
        WHERE b.artisan_id = $1
      `;
    }

    if (status) {
      q += ` AND b.status = $${paramIndex++}`;
      params.push(status);
    }

    q += ` ORDER BY b.created_at DESC`;

    const { rows } = await query(q, params);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await query(`SELECT * FROM bookings WHERE id = $1`, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Booking not found' });
    
    const booking = rows[0];
    if (booking.customer_id !== req.user.id && booking.artisan_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(booking);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/status', requireArtisan, async (req, res, next) => {
  const { status } = req.body;
  const validTransitions = ['accepted', 'on_the_way', 'working', 'completed', 'cancelled'];
  if (!validTransitions.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const checkRes = await query(`SELECT * FROM bookings WHERE id = $1`, [req.params.id]);
    if (checkRes.rows.length === 0) return res.status(404).json({ message: 'Booking not found' });
    const booking = checkRes.rows[0];

    if (booking.artisan_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { rows } = await query(`
      UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *
    `, [status, req.params.id]);

    if (status === 'completed') {
      await query(`UPDATE artisans SET completed_jobs = completed_jobs + 1 WHERE id = $1`, [req.user.id]);
    }

    await query(`
      INSERT INTO notifications (user_id, title, body, type)
      VALUES ($1, $2, $3, $4)
    `, [booking.customer_id, 'Booking Update', 'Your booking status has been updated to ' + status, 'booking']);

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireCustomer, async (req, res, next) => {
  try {
    const checkRes = await query(`SELECT * FROM bookings WHERE id = $1`, [req.params.id]);
    if (checkRes.rows.length === 0) return res.status(404).json({ message: 'Booking not found' });
    const booking = checkRes.rows[0];

    if (booking.customer_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (booking.status !== 'booked') {
      return res.status(400).json({ message: 'Cannot cancel a booking that has already been accepted' });
    }

    const { rows } = await query(`
      UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *
    `, [req.params.id]);

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
