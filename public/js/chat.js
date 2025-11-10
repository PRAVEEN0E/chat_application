import { socket } from './socket.js';
import { setUser, showLoginSuccess, addSystemLine, addBubble } from './ui.js';

const chatBox   = document.getElementById('chatBox');
const msgInput  = document.getElementById('msgInput');
const sendBtn   = document.getElementById('sendBtn');
const nameInput = document.getElementById('nameInput');
const loginBtn  = document.getElementById('loginBtn');

let myName = null;

// Login
loginBtn.addEventListener('click', () => {
  const name = (nameInput.value || '').trim();
  if (!name) return;
  socket.emit('login', name);
});

socket.on('loginSuccess', (name) => {
  myName = name;
  setUser(name);
  showLoginSuccess();
});

// System info
socket.on('systemInfo', (text) => addSystemLine(text));

// Load history
socket.on('chatHistory', (rows) => {
  rows.forEach(r => addBubble(r, r.username === myName));
});

// Send message
sendBtn.addEventListener('click', () => {
  const message = (msgInput.value || '').trim();
  if (!message) return;
  socket.emit('sendMessage', message);
  msgInput.value = '';
});

msgInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

// Receive broadcast
socket.on('broadcastMessage', (payload) => {
  addBubble(payload, payload.username === myName);
});
