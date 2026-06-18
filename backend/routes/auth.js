const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query } = require('../db/pool');
const { body, validationResult } = require('express-validator');
const { verifyToken } = require('../middleware/auth');

router.post('/register', [
  body('full_name').notEmpty().withMessage('Full name is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('user_type').isIn(['customer', 'artisan']).withMessage('Invalid user type')
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { full_name, phone, email, password, user_type, state } = req.body;

  try {
    const existing = await query('SELECT id FROM users WHERE phone = $1', [phone]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Phone number already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    await query('BEGIN');
    const userRes = await query(
      `INSERT INTO users (full_name, phone, email, password_hash, user_type, state)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, full_name, phone, email, user_type, state, trust_score, wallet_balance, is_verified`,
      [full_name, phone, email, password_hash, user_type, state]
    );
    const user = userRes.rows[0];

    if (user_type === 'artisan') {
      await query(`INSERT INTO artisans (id) VALUES ($1)`, [user.id]);
    }
    await query('COMMIT');

    const token = jwt.sign({ id: user.id, phone: user.phone, user_type: user.user_type }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    res.status(201).json({ token, user });
  } catch (err) {
    await query('ROLLBACK');
    next(err);
  }
});

router.post('/login', [
  body('phone').notEmpty().withMessage('Phone is required'),
  body('password').notEmpty().withMessage('Password is required'),
  body('user_type').isIn(['customer', 'artisan']).withMessage('Invalid user type')
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { phone, password, user_type } = req.body;

  try {
    const userRes = await query('SELECT * FROM users WHERE phone = $1 AND user_type = $2', [phone, user_type]);
    if (userRes.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid phone number or user type' });
    }
    const user = userRes.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    delete user.password_hash;

    if (user_type === 'artisan') {
      const artisanRes = await query('SELECT * FROM artisans WHERE id = $1', [user.id]);
      if (artisanRes.rows.length > 0) {
        Object.assign(user, artisanRes.rows[0]);
      }
    }

    const token = jwt.sign({ id: user.id, phone: user.phone, user_type: user.user_type }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
});

router.post('/refresh', verifyToken, async (req, res, next) => {
  try {
    const token = jwt.sign({ id: req.user.id, phone: req.user.phone, user_type: req.user.user_type }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
