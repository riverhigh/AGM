const express = require('express');
const router = express.Router();
const { query } = require('../db/pool');
const { verifyToken } = require('../middleware/auth');

router.use(verifyToken);

router.get('/me', async (req, res, next) => {
  try {
    const { rows } = await query(`SELECT id, full_name, phone, email, user_type, state, avatar_url, wallet_balance, trust_score, is_verified FROM users WHERE id = $1`, [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    const user = rows[0];

    if (user.user_type === 'artisan') {
      const artisanRes = await query(`SELECT bio, service_category, service_name, skills, base_price, location, response_time, completed_jobs, rating, reviews_count, is_available FROM artisans WHERE id = $1`, [user.id]);
      if (artisanRes.rows.length > 0) {
        Object.assign(user, artisanRes.rows[0]);
      }
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.patch('/me', async (req, res, next) => {
  const { full_name, email, state, fcm_token } = req.body;
  try {
    const { rows } = await query(`
      UPDATE users
      SET full_name = COALESCE($1, full_name),
          email = COALESCE($2, email),
          state = COALESCE($3, state),
          fcm_token = COALESCE($4, fcm_token)
      WHERE id = $5
      RETURNING id, full_name, phone, email, user_type, state, avatar_url, wallet_balance, trust_score, is_verified
    `, [full_name, email, state, fcm_token, req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.get('/me/notifications', async (req, res, next) => {
  try {
    const { rows } = await query(`
      SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC
    `, [req.user.id]);
    
    // Mark as read
    await query(`UPDATE notifications SET is_read = true WHERE user_id = $1 AND is_read = false`, [req.user.id]);

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.patch('/me/notifications/read', async (req, res, next) => {
  try {
    await query(`UPDATE notifications SET is_read = true WHERE user_id = $1`, [req.user.id]);
    res.json({ message: 'Notifications marked as read' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
