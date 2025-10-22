const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

app.use(cors());
app.use(express.json({ limit: '5mb' }));

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ questions: [], rewards: [] }, null, 2));
  }
}

function readDb() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  try { return JSON.parse(raw || '{}'); } catch (e) { return { questions: [], rewards: [] }; }
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// API endpoints
app.get('/api/questions', (req, res) => {
  const db = readDb();
  res.json(db.questions || []);
});

app.put('/api/questions', (req, res) => {
  const { body } = req;
  if (!Array.isArray(body)) return res.status(400).json({ error: 'Expected array of questions' });
  const db = readDb();
  db.questions = body;
  writeDb(db);
  res.json({ ok: true, count: db.questions.length });
});

app.get('/api/rewards', (req, res) => {
  const db = readDb();
  res.json(db.rewards || []);
});

app.put('/api/rewards', (req, res) => {
  const { body } = req;
  if (!Array.isArray(body)) return res.status(400).json({ error: 'Expected array of rewards' });
  const db = readDb();
  db.rewards = body;
  writeDb(db);
  res.json({ ok: true, count: db.rewards.length });
});

// Serve static frontend
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
