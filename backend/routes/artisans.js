const express = require('express');
const router = express.Router();
const { query } = require('../db/pool');
const { verifyToken, requireArtisan } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const { category, state, search, available, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let q = `
      SELECT u.id, u.full_name as name, u.state, u.avatar_url as avatar, u.trust_score, u.is_verified,
             a.service_category as category, a.service_name as service, a.bio, a.skills, a.base_price as price,
             a.location, a.response_time, a.completed_jobs, a.rating, a.reviews_count as reviews, a.is_available as "isAvailable"
      FROM users u
      JOIN artisans a ON u.id = a.id
      WHERE u.user_type = 'artisan'
    `;
    const params = [];
    let paramIndex = 1;

    if (category) {
      q += ` AND a.service_category = $${paramIndex++}`;
      params.push(category);
    }
    if (state) {
      q += ` AND u.state = $${paramIndex++}`;
      params.push(state);
    }
    if (search) {
      q += ` AND (u.full_name ILIKE $${paramIndex} OR a.service_name ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    if (available !== undefined) {
      q += ` AND a.is_available = $${paramIndex++}`;
      params.push(available === 'true');
    }

    q += ` ORDER BY a.rating DESC NULLS LAST LIMIT $${paramIndex++} OFFSET $${paramIndex}`;
    params.push(limit, offset);

    const { rows } = await query(q, params);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await query(`
      SELECT u.id, u.full_name as name, u.state, u.avatar_url as avatar, u.trust_score, u.is_verified,
             a.service_category as category, a.service_name as service, a.bio, a.skills, a.base_price as price,
             a.location, a.response_time, a.completed_jobs, a.rating, a.reviews_count as reviews, a.is_available as "isAvailable"
      FROM users u
      JOIN artisans a ON u.id = a.id
      WHERE u.id = $1
    `, [req.params.id]);

    if (rows.length === 0) return res.status(404).json({ message: 'Artisan not found' });
    
    // Fetch last 5 reviews
    const reviewsRes = await query(`
      SELECT r.id, r.rating, r.comment, r.created_at as date, cu.full_name as name
      FROM reviews r
      JOIN users cu ON r.customer_id = cu.id
      WHERE r.artisan_id = $1
      ORDER BY r.created_at DESC LIMIT 5
    `, [req.params.id]);

    const artisan = rows[0];
    artisan.recent_reviews = reviewsRes.rows;

    res.json(artisan);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', verifyToken, async (req, res, next) => {
  if (req.user.id !== req.params.id) {
    return res.status(403).json({ message: 'Forbidden. Can only update own profile.' });
  }

  const { bio, skills, base_price, location, response_time, service_name, service_category } = req.body;
  try {
    const { rows } = await query(`
      UPDATE artisans
      SET bio = COALESCE($1, bio),
          skills = COALESCE($2, skills),
          base_price = COALESCE($3, base_price),
          location = COALESCE($4, location),
          response_time = COALESCE($5, response_time),
          service_name = COALESCE($6, service_name),
          service_category = COALESCE($7, service_category)
      WHERE id = $8
      RETURNING *
    `, [bio, skills, base_price, location, response_time, service_name, service_category, req.user.id]);
    
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/availability', verifyToken, requireArtisan, async (req, res, next) => {
  if (req.user.id !== req.params.id) {
    return res.status(403).json({ message: 'Forbidden.' });
  }

  const { is_available } = req.body;
  if (typeof is_available !== 'boolean') {
    return res.status(400).json({ message: 'is_available must be a boolean' });
  }

  try {
    const { rows } = await query(`
      UPDATE artisans SET is_available = $1 WHERE id = $2 RETURNING is_available
    `, [is_available, req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.get('/:id/reviews', async (req, res, next) => {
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
    `, [req.params.id, limit, offset]);

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
