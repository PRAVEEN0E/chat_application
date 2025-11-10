import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mysql from 'mysql2/promise';

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static('public'));
app.use(express.json());

// MySQL pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  connectionLimit: 10,
  charset: 'utf8mb4'
});

// (Optional) health check
app.get('/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ ok: rows[0].ok === 1 });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

io.on('connection', async (socket) => {
  console.log('✅ User connected:', socket.id);

  // send last 50 messages
  try {
    const [rows] = await pool.query(
      'SELECT username, content, created_at FROM messages ORDER BY id DESC LIMIT 50'
    );
    socket.emit('chatHistory', rows.reverse());
  } catch (e) {
    console.error('History fetch error:', e.message);
  }

  // login with name
  socket.on('login', (username) => {
    const clean = String(username || '').trim().slice(0, 50);
    if (!clean) return;
    socket.data.username = clean;
    socket.emit('loginSuccess', clean);
    socket.broadcast.emit('systemInfo', `${clean} joined the chat ✨`);
  });

  // message
  socket.on('sendMessage', async (content) => {
    const message = String(content || '').trim();
    const username = socket.data.username || 'Unknown';
    if (!message) return;

    // broadcast
    const payload = { username, content: message, created_at: new Date().toISOString() };
    io.emit('broadcastMessage', payload);

    // persist
    try {
      await pool.query('INSERT INTO messages (username, content) VALUES (?, ?)', [username, message]);
    } catch (e) {
      console.error('DB insert error:', e.message);
    }
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
