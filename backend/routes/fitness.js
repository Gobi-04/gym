const express = require('express');
const router = express.Router();
const db = require('../config/db');

const VALID_DAYS = new Set(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
let waterTableReady = false;

async function ensureWaterTable() {
  if (waterTableReady) return;
  await db.query(`
    CREATE TABLE IF NOT EXISTS water_intake (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      day_of_week ENUM('Mon','Tue','Wed','Thu','Fri','Sat','Sun') NOT NULL,
      intake_ml INT NOT NULL DEFAULT 0,
      target_ml INT NOT NULL DEFAULT 3500,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY uniq_user_day (user_id, day_of_week),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
  waterTableReady = true;
}

// GET: Weekly water intake by user ID (keyed by day of week)
router.get('/water/:userId', async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({ error: 'Valid user ID is required.' });
    }

    await ensureWaterTable();
    const [rows] = await db.query(
      'SELECT day_of_week, intake_ml, target_ml FROM water_intake WHERE user_id = ?',
      [userId]
    );

    const days = {};
    for (const row of rows) {
      days[row.day_of_week] = {
        intake: Number(row.intake_ml) || 0,
        target: Number(row.target_ml) || null,
      };
    }

    return res.json({ days });
  } catch (error) {
    console.error('Error fetching weekly water intake:', error);
    return res.status(500).json({ error: 'Failed to fetch weekly water intake.' });
  }
});

// PUT: Save water intake and target for a specific day of week
router.put('/water', async (req, res) => {
  try {
    const { userId, day, intake, target } = req.body;
    const numericUserId = Number(userId);

    if (!Number.isInteger(numericUserId) || numericUserId <= 0) {
      return res.status(400).json({ error: 'Valid user ID is required.' });
    }
    if (!VALID_DAYS.has(day)) {
      return res.status(400).json({ error: 'Valid day of week (Mon-Sun) is required.' });
    }

    const clampedIntake = Math.min(Math.max(Math.round(Number(intake) || 0), 0), 10000);
    const clampedTarget =
      target !== undefined && target !== null && !Number.isNaN(Number(target))
        ? Math.min(Math.max(Math.round(Number(target)), 500), 10000)
        : 3500;

    await ensureWaterTable();
    await db.query(
      `INSERT INTO water_intake (user_id, day_of_week, intake_ml, target_ml)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         intake_ml = VALUES(intake_ml),
         target_ml = VALUES(target_ml)`,
      [numericUserId, day, clampedIntake, clampedTarget]
    );

    return res.json({
      message: 'Water intake saved successfully!',
      day,
      intake: clampedIntake,
      target: clampedTarget,
    });
  } catch (error) {
    console.error('Error saving water intake:', error);
    return res.status(500).json({ error: 'Failed to save water intake.' });
  }
});

// POST or PUT: Update fitness onboarding data (goal, diet)
router.post('/onboarding', async (req, res) => {
  try {
    const { userId, goal, diet } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required.' });
    }

    await db.query(
      `INSERT INTO fitness_profiles (user_id, goal, diet)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE goal = VALUES(goal), diet = VALUES(diet)`,
      [userId, goal || 'muscle-building', diet || '']
    );

    return res.json({ message: 'Fitness profile updated successfully!' });
  } catch (error) {
    console.error('Fitness onboarding error:', error);
    return res.status(500).json({ error: 'Failed to update fitness profile.' });
  }
});

// GET: Fitness profile by user ID
router.get('/:userId', async (req, res) => {
  try {
    const [profiles] = await db.query(
      'SELECT * FROM fitness_profiles WHERE user_id = ? LIMIT 1',
      [req.params.userId]
    );

    if (profiles.length === 0) {
      return res.json({ goal: 'muscle-building', diet: '' });
    }

    return res.json(profiles[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({ error: 'Failed to fetch fitness profile.' });
  }
});

module.exports = router;
