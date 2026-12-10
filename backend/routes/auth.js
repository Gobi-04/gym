const express = require('express');
const router = express.Router();
const db = require('../config/db');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const OTP_TTL_MS = 10 * 60 * 1000;

const hashValue = (value) => crypto.createHash('sha256').update(String(value)).digest('hex');

const createTransporter = () => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('Email SMTP settings are not configured.');
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// POST: Sign Up (Register + Optional Plan Payment)
router.post('/register', async (req, res) => {
  let connection;
  try {
    const { name, email, phone, password, plan, amount, paymentMethod } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ error: 'Name, email, phone, and password are required.' });
    }

    const cleanName = typeof name === "string" ? name.trim() : "";

    if (!cleanName || /\p{Nd}/u.test(cleanName)) {
      return res.status(400).json({
        error: "Enter a full name without digits.",
  });
}

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    connection = await db.getConnection();
    await connection.beginTransaction();

    // Check if email or phone already exists
    const [existing] = await connection.query(
      'SELECT id FROM users WHERE email = ? OR phone = ? LIMIT 1',
      [cleanEmail, cleanPhone]
    );

    if (existing.length > 0) {
      await connection.rollback();
      return res.status(409).json({ error: 'This email or phone number is already registered.' });
    }

    // Insert user
    const [userResult] = await connection.query(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      [name.trim(), cleanEmail, cleanPhone, password]
    );

    const userId = userResult.insertId;

    // If plan is provided, insert membership and payment record
    if (plan) {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1); // Default 1 month

      await connection.query(
        'INSERT INTO memberships (user_id, plan_name, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)',
        [userId, plan, startDate, endDate, 'active']
      );

      await connection.query(
        'INSERT INTO payments (user_id, plan_name, amount, payment_method, status) VALUES (?, ?, ?, ?, ?)',
        [userId, plan, amount || 1499.00, paymentMethod || 'UPI', 'success']
      );
    }

    // Initialize fitness profile
    await connection.query(
      'INSERT IGNORE INTO fitness_profiles (user_id, goal, diet) VALUES (?, ?, ?)',
      [userId, 'muscle-building', '']
    );

    await connection.commit();
    return res.status(201).json({
      message: 'User registered successfully!',
      user: {
        id: userId,
        name: name.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        plan: plan || null
      }
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Database error occurred during registration.' });
  } finally {
    if (connection) connection.release();
  }
});

// POST: Activate membership after account registration
router.post('/membership', async (req, res) => {
  const { userId, plan, amount, paymentMethod } = req.body;
  const planDurations = {
    'Monthly - 1 Month': 1,
    'Quarterly - 3 Months': 3,
    'Half-Yearly - 6 Months': 6,
    'Annual - 12 Months': 12,
  };
  const numericUserId = Number(userId);
  const numericAmount = Number(amount);

  if (
    !Number.isInteger(numericUserId) ||
    numericUserId < 1 ||
    !Object.prototype.hasOwnProperty.call(planDurations, plan) ||
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0 ||
    typeof paymentMethod !== 'string' ||
    !paymentMethod.trim()
  ) {
    return res.status(400).json({ error: 'Valid member, plan, amount, and payment method are required.' });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [users] = await connection.query(
      'SELECT id FROM users WHERE id = ? AND role = "member" FOR UPDATE',
      [numericUserId]
    );
    if (users.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'Member account not found.' });
    }

    const [memberships] = await connection.query(
      'SELECT id, plan_name, status FROM memberships WHERE user_id = ? ORDER BY id DESC LIMIT 1 FOR UPDATE',
      [numericUserId]
    );
    const currentMembership = memberships[0];
    if (currentMembership?.status === 'active') {
      if (currentMembership.plan_name === plan) {
        await connection.commit();
        return res.json({ message: 'Membership is already active.' });
      }
      await connection.rollback();
      return res.status(409).json({ error: 'This member already has an active membership.' });
    }

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + planDurations[plan]);

    await connection.query(
      'INSERT INTO memberships (user_id, plan_name, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)',
      [numericUserId, plan, startDate, endDate, 'active']
    );
    await connection.query(
      'INSERT INTO payments (user_id, plan_name, amount, payment_method, status) VALUES (?, ?, ?, ?, ?)',
      [numericUserId, plan, numericAmount, paymentMethod.trim(), 'success']
    );

    await connection.commit();
    return res.json({ message: 'Membership activated successfully.' });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error('Membership activation error:', error);
    return res.status(500).json({ error: 'Database error occurred during membership activation.' });
  } finally {
    if (connection) connection.release();
  }
});

// POST: Send a password-reset OTP to the member's registered Gmail
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string') {
    return res.status(400).json({ error: 'Registered email address is required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  try {
    const [users] = await db.query(
      'SELECT id, name, email FROM users WHERE email = ? AND role = "member" LIMIT 1',
      [cleanEmail]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'No member account found with this email address.' });
    }

    const user = users[0];
    const otp = String(crypto.randomInt(100000, 1000000));
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + OTP_TTL_MS);

    await db.query(
      'DELETE FROM password_reset_otps WHERE user_id = ?',
      [user.id]
    );
    await db.query(
      `INSERT INTO password_reset_otps
       (user_id, otp_hash, reset_token_hash, expires_at, verified_at)
       VALUES (?, ?, ?, ?, NULL)`,
      [user.id, hashValue(otp), hashValue(resetToken), expiresAt]
    );

    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"FitGuide Gym" <${process.env.SMTP_USER}>`,
      to: user.email,
      subject: 'Your FitGuide password reset OTP',
      text: `Hello ${user.name},\n\nYour password reset OTP is ${otp}. It expires in 10 minutes.\n\nIf you did not request this, ignore this email.`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px;border:1px solid #e5e5e5;border-radius:12px">
          <h2 style="color:#1a1a1a">FitGuide password reset</h2>
          <p>Hello ${user.name},</p>
          <p>Use this OTP to reset your password. It expires in <strong>10 minutes</strong>.</p>
          <div style="font-size:32px;font-weight:bold;letter-spacing:8px;background:#c5ff16;color:#111;padding:16px;text-align:center;border-radius:8px">${otp}</div>
          <p style="color:#666;font-size:13px;margin-top:20px">If you did not request this, ignore this email.</p>
        </div>
      `,
    });

    return res.json({
      message: 'OTP sent successfully.',
      resetToken,
      maskedEmail: user.email.replace(/(^.).*(@.*$)/, '$1***$2'),
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    if (error.message === 'Email SMTP settings are not configured.') {
      return res.status(500).json({ error: 'Email service is not configured. Add the Gmail SMTP settings in the backend environment.' });
    }
    if (error.code && error.code.startsWith('EAUTH')) {
      return res.status(500).json({ error: 'Gmail authentication failed. Check the SMTP_USER and Gmail app password.' });
    }
    if (
      error.code === 'ESOCKET' &&
      /certificate|self-signed/i.test(error.message || '')
    ) {
      return res.status(500).json({
        error: 'Gmail TLS certificate could not be verified. Start the backend with Node system CA support and check Windows trusted certificates.',
      });
    }
    return res.status(500).json({ error: 'Unable to send the password reset OTP.' });
  }
});

// POST: Verify the emailed OTP
router.post('/verify-reset-otp', async (req, res) => {
  const { email, otp, resetToken } = req.body;
  if (!email || !otp || !resetToken) {
    return res.status(400).json({ error: 'Email, OTP, and reset token are required.' });
  }

  try {
    const cleanEmail = String(email).trim().toLowerCase();
    const [users] = await db.query('SELECT id FROM users WHERE email = ? LIMIT 1', [cleanEmail]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'Account not found.' });
    }

    const [requests] = await db.query(
      `SELECT otp_hash, reset_token_hash, expires_at, verified_at
       FROM password_reset_otps WHERE user_id = ? LIMIT 1`,
      [users[0].id]
    );
    if (requests.length === 0) {
      return res.status(400).json({ error: 'Request a new OTP first.' });
    }

    const request = requests[0];
    if (new Date(request.expires_at).getTime() < Date.now()) {
      await db.query('DELETE FROM password_reset_otps WHERE user_id = ?', [users[0].id]);
      return res.status(400).json({ error: 'OTP has expired. Request a new one.' });
    }
    if (
      request.reset_token_hash !== hashValue(resetToken) ||
      request.otp_hash !== hashValue(String(otp).trim())
    ) {
      return res.status(400).json({ error: 'Invalid OTP.' });
    }

    await db.query(
      'UPDATE password_reset_otps SET verified_at = NOW() WHERE user_id = ?',
      [users[0].id]
    );
    return res.json({ message: 'OTP verified successfully.' });
  } catch (error) {
    console.error('Verify OTP error:', error);
    return res.status(500).json({ error: 'Unable to verify the OTP.' });
  }
});

// POST: Set the new password after successful OTP verification
router.post('/reset-password', async (req, res) => {
  const { email, resetToken, newPassword } = req.body;
  if (!email || !resetToken || !newPassword) {
    return res.status(400).json({ error: 'Email, reset token, and new password are required.' });
  }
  if (String(newPassword).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const cleanEmail = String(email).trim().toLowerCase();
    const [users] = await connection.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [cleanEmail]
    );
    if (users.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'Account not found.' });
    }

    const [requests] = await connection.query(
      `SELECT reset_token_hash, expires_at, verified_at
       FROM password_reset_otps WHERE user_id = ? LIMIT 1 FOR UPDATE`,
      [users[0].id]
    );
    if (
      requests.length === 0 ||
      requests[0].reset_token_hash !== hashValue(resetToken) ||
      !requests[0].verified_at ||
      new Date(requests[0].expires_at).getTime() < Date.now()
    ) {
      await connection.rollback();
      return res.status(400).json({ error: 'Reset session is invalid or expired.' });
    }

    await connection.query(
      'UPDATE users SET password = ? WHERE id = ?',
      [String(newPassword), users[0].id]
    );
    await connection.query(
      'DELETE FROM password_reset_otps WHERE user_id = ?',
      [users[0].id]
    );
    await connection.commit();
    return res.json({ message: 'Password reset successfully. You can now sign in.' });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error('Reset password error:', error);
    return res.status(500).json({ error: 'Unable to reset the password.' });
  } finally {
    if (connection) connection.release();
  }
});

// POST: Login
router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({ error: 'Email/Phone and password are required.' });
    }

    const cleanLogin = login.trim().toLowerCase();

    // Find user by email or phone
    const [users] = await db.query(
      'SELECT id, name, email, phone, password, role FROM users WHERE email = ? OR phone = ? LIMIT 1',
      [cleanLogin, cleanLogin]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'No account found with this email or mobile number.' });
    }

    const user = users[0];

    // Check password
    if (user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password. Please try again.' });
    }

    // Get latest active membership
    const [memberships] = await db.query(
      'SELECT plan_name, status, start_date, end_date FROM memberships WHERE user_id = ? ORDER BY id DESC LIMIT 1',
      [user.id]
    );

    // Get fitness profile
    const [profiles] = await db.query(
      'SELECT goal, diet FROM fitness_profiles WHERE user_id = ? LIMIT 1',
      [user.id]
    );

    return res.json({
      message: 'Login successful!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        plan: memberships.length > 0 ? memberships[0].plan_name : null,
        membership: memberships[0] || null,
        fitnessProfile: profiles[0] || null
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Database error occurred during login.' });
  }
});

// GET: Current user details
router.get('/user/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const [users] = await db.query(
      'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = users[0];
    const [memberships] = await db.query('SELECT * FROM memberships WHERE user_id = ? ORDER BY id DESC', [userId]);
    const [payments] = await db.query('SELECT * FROM payments WHERE user_id = ? ORDER BY id DESC', [userId]);
    const [profile] = await db.query('SELECT * FROM fitness_profiles WHERE user_id = ? LIMIT 1', [userId]);

    return res.json({
      ...user,
      memberships,
      payments,
      fitnessProfile: profile[0] || null
    });
  } catch (error) {
    console.error('Fetch user error:', error);
    return res.status(500).json({ error: 'Database error fetching user details.' });
  }
});

module.exports = router;
