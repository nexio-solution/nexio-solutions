const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ success: false, message: 'Authentication required' });
};

// Get all learning categories
router.get('/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM learning_categories ORDER BY sort_order ASC'
    );
    res.json({ success: true, categories: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching categories', error: err.message });
  }
});

// Get learning content by category
router.get('/category/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    // Get category
    const categoryResult = await pool.query(
      'SELECT * FROM learning_categories WHERE slug = $1',
      [slug]
    );

    if (categoryResult.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    // Get content for category
    const contentResult = await pool.query(
      `SELECT id, title, slug, description, difficulty_level, duration_minutes, sort_order 
       FROM learning_content 
       WHERE category_id = $1 AND is_published = true 
       ORDER BY sort_order ASC`,
      [categoryResult.rows[0].id]
    );

    res.json({
      success: true,
      category: categoryResult.rows[0],
      content: contentResult.rows
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching content', error: err.message });
  }
});

// Get specific learning content
router.get('/content/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    const result = await pool.query(
      `SELECT lc.*, cat.name as category_name, cat.slug as category_slug
       FROM learning_content lc
       JOIN learning_categories cat ON lc.category_id = cat.id
       WHERE lc.slug = $1 AND lc.is_published = true`,
      [slug]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    res.json({ success: true, content: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching content', error: err.message });
  }
});

// Get user progress (requires authentication)
router.get('/progress', isAuthenticated, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT up.*, lc.title, lc.slug, cat.name as category_name
       FROM user_progress up
       JOIN learning_content lc ON up.content_id = lc.id
       JOIN learning_categories cat ON lc.category_id = cat.id
       WHERE up.user_id = $1
       ORDER BY up.last_accessed DESC`,
      [req.user.id]
    );

    res.json({ success: true, progress: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching progress', error: err.message });
  }
});

// Update user progress (requires authentication)
router.post('/progress', isAuthenticated, async (req, res) => {
  try {
    const { content_id, status, progress_percentage } = req.body;
    const user_id = req.user.id;

    // Check if progress record exists
    const existing = await pool.query(
      'SELECT * FROM user_progress WHERE user_id = $1 AND content_id = $2',
      [user_id, content_id]
    );

    let result;
    if (existing.rows.length > 0) {
      // Update existing progress
      result = await pool.query(
        `UPDATE user_progress 
         SET status = $1, progress_percentage = $2, last_accessed = CURRENT_TIMESTAMP,
             started_at = COALESCE(started_at, CURRENT_TIMESTAMP),
             completed_at = CASE WHEN $1 = 'completed' THEN CURRENT_TIMESTAMP ELSE completed_at END
         WHERE user_id = $3 AND content_id = $4
         RETURNING *`,
        [status, progress_percentage, user_id, content_id]
      );
    } else {
      // Create new progress record
      result = await pool.query(
        `INSERT INTO user_progress (user_id, content_id, status, progress_percentage, started_at, completed_at)
         VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, 
                 CASE WHEN $3 = 'completed' THEN CURRENT_TIMESTAMP ELSE NULL END)
         RETURNING *`,
        [user_id, content_id, status, progress_percentage]
      );
    }

    res.json({ success: true, progress: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating progress', error: err.message });
  }
});

module.exports = router;
