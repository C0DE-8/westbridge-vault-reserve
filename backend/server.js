// server.js
require('dotenv').config();
const express = require('express');
const db = require('./db');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const gmailRoutes = require('./routes/gmailRoutes');
const cors = require('cors');

const app = express();

app.set('trust proxy', 1);

// Enable CORS
app.use(cors({
  origin: '*', // or replace '*' with your frontend URL, e.g., 'http://localhost:3000'
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}));

// In server.js or app.js
app.use('/uploads', express.static('uploads'));


app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/admin/gmail', gmailRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/gmail', gmailRoutes);

app.get('/', (req, res) => {
  res.send('Backend Running âœ…');
});

app.get('/api/health/db', (req, res) => {
  db.getConnection((err, connection) => {
    if (err) {
      return res.status(503).json({
        ok: false,
        error: 'Database unavailable',
        code: err.code || null
      });
    }

    connection.ping((pingErr) => {
      connection.release();
      if (pingErr) {
        return res.status(503).json({
          ok: false,
          error: 'Database ping failed',
          code: pingErr.code || null
        });
      }

      res.json({ ok: true });
    });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`ðŸš€ Server running on port http://localhost:${PORT}`));
