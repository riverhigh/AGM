const express = require('express');
const router = express.Router();
const { query } = require('../db/pool');
const { verifyToken, requireCustomer } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

router.post('/', verifyToken, requireCustomer, [
  body('booking_id').isUUID(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().isString()
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { booking_id, rating, comment } = req.body;

  try {
    await query('BEGIN');

    const bookingRes = await query(`SELECT * FROM bookings WHERE id = $1`, [booking_id]);
    if (bookingRes.rows.length === 0) {
      await query('ROLLBACK');
      return res.status(404).json({ message: 'Booking not found' });
    }
    const booking = bookingRes.rows[0];

    if (booking.customer_id !== req.user.id) {
      await query('ROLLBACK');
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (booking.status !== 'completed') {
      await query('ROLLBACK');
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    const { rows } = await query(`
      INSERT INTO reviews (booking_id, customer_id, artisan_id, rating, comment)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `, [booking_id, req.user.id, booking.artisan_id, rating, comment]);

    // Recalculate rating
    const ratingRes = await query(`
      SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM reviews WHERE artisan_id = $1
    `, [booking.artisan_id]);
    const avg = parseFloat(ratingRes.rows[0].avg_rating).toFixed(2);
    const count = parseInt(ratingRes.rows[0].count);

    await query(`
      UPDATE artisans SET rating = $1, reviews_count = $2 WHERE id = $3
    `, [avg, count, booking.artisan_id]);

    // Customer trust score logic
    const completedCountRes = await query(`
      SELECT COUNT(*) as count FROM bookings WHERE customer_id = $1 AND status = 'completed'
    `, [req.user.id]);
    const completedCount = parseInt(completedCountRes.rows[0].count);
    
    let newScore = 'bronze';
    if (completedCount > 50) newScore = 'platinum';
    else if (completedCount > 20) newScore = 'gold';
    else if (completedCount > 5) newScore = 'silver';

    await query(`UPDATE users SET trust_score = $1 WHERE id = $2`, [newScore, req.user.id]);

    await query('COMMIT');
    res.status(201).json(rows[0]);
  } catch (err) {
    await query('ROLLBACK');
    next(err);
  }
});

router.get('/artisan/:artisanId', async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const { rows } = await query(`
      SELECT r.id, r.rating, r.comment, TO_CHAR(r.created_at, 'Mon DD, YYYY') as date, cu.full_name as name
      FROM reviews r
      JOIN users cu ON r.customer_id = cu.id
      WHERE r.artisan_id = $1
      ORDER BY r.created_at DESC
      LIMIT $2 OFFSET $3
    `, [req.params.artisanId, limit, offset]);

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
