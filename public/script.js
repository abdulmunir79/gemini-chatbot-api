const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversationHistory = [];

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  // Kirim pesan ke backend API
  fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ conversation: conversationHistory }),
  })
    .then(response => response.json())
    .then(data => {
      appendMessage('bot', data.result);
    })
    .catch(error => {
      console.error('Error:', error);
      appendMessage('bot', 'Error: Could not get a response from the bot.');
    });
});

function appendMessage(sender, text) {
  conversationHistory.push({ role: sender, text: text });
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
