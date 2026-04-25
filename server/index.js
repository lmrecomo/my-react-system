const express = require('express');
const mysql   = require('mysql2/promise');
const cors    = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host:     'localhost',
  user:     'root',
  password: '',        // XAMPP default — change if you set a password
  database: 'dentacare',
  waitForConnections: true,
});

// GET all  (optional ?status= filter)
app.get('/api/appointments', async (req, res) => {
  try {
    const { status } = req.query;
    const [rows] = status
      ? await pool.query('SELECT * FROM appointments WHERE status = ? ORDER BY date, time', [status])
      : await pool.query('SELECT * FROM appointments ORDER BY date, time');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET one
app.get('/api/appointments/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create
app.post('/api/appointments', async (req, res) => {
  try {
    const { name, phone, email, doctor, service, date, time, notes } = req.body;
    if (!name || !phone || !doctor || !service || !date || !time)
      return res.status(400).json({ error: 'Missing required fields' });
    const [result] = await pool.query(
      'INSERT INTO appointments (name,phone,email,doctor,service,date,time,notes) VALUES (?,?,?,?,?,?,?,?)',
      [name, phone, email || '', doctor, service, date, time, notes || '']
    );
    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update
app.put('/api/appointments/:id', async (req, res) => {
  try {
    const { name, phone, email, doctor, service, date, time, notes, status } = req.body;
    await pool.query(
      'UPDATE appointments SET name=?,phone=?,email=?,doctor=?,service=?,date=?,time=?,notes=?,status=? WHERE id=?',
      [name, phone, email || '', doctor, service, date, time, notes || '', status, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH status only
app.patch('/api/appointments/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query('UPDATE appointments SET status=? WHERE id=?', [status, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete('/api/appointments/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM appointments WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log('✅ API running → http://localhost:3001'));
