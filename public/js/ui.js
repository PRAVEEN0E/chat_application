export function setUser(name) {
  const userBadge = document.getElementById('userBadge');
  userBadge.textContent = name ? `👤 ${name}` : '';
}

export function showLoginSuccess() {
  document.getElementById('loginSection').classList.add('hidden');
  document.getElementById('inputSection').classList.remove('hidden');

  // Focus on message input (mobile safe)
  setTimeout(() => document.getElementById('msgInput')?.focus(), 50);
}

export function addSystemLine(text) {
  const chatBox = document.getElementById('chatBox');
  const d = document.createElement('div');
  d.className = 'text-center text-[11px] text-slate-300 opacity-80';
  d.textContent = text;
  chatBox.appendChild(d);
}

export function addBubble({ username, content, created_at }, mine = false) {
  const chatBox = document.getElementById('chatBox');

  const row = document.createElement('div');
  row.className = mine ? 'flex justify-end' : 'flex justify-start';

  const bubble = document.createElement('div');
  bubble.className = [
    'rounded-xl', 'px-3', 'py-2', 'max-w-[80%]', 'shadow',
    mine ? 'bg-cyan-500 text-black' : 'bg-slate-700 text-white'
  ].join(' ');

  const name = document.createElement('div');
  name.className = 'text-[11px] font-semibold opacity-80';
  name.textContent = username;

  const text = document.createElement('div');
  text.className = 'text-sm break-words';
  text.textContent = content;

  const meta = document.createElement('div');
  meta.className = 'text-[10px] opacity-70 mt-1';
  meta.textContent = new Date(created_at || Date.now()).toLocaleTimeString();

  bubble.appendChild(name);
  bubble.appendChild(text);
  bubble.appendChild(meta);

  row.appendChild(bubble);
  chatBox.appendChild(row);
  chatBox.scrollTop = chatBox.scrollHeight;
}
