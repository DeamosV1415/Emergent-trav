// Chat functionality
const welcomeScreen = document.getElementById('welcome-screen');
const messagesContainer = document.getElementById('messages-container');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const charCount = document.getElementById('char-count');
const newChatBtn = document.getElementById('new-chat-btn');
const historyList = document.getElementById('history-list');

let chats = JSON.parse(localStorage.getItem('travescape_chats')) || [];
let currentChatId = null;

// Auto-resize textarea
messageInput.addEventListener('input', function() {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 150) + 'px';
  charCount.textContent = `${this.value.length}/2000`;
  sendBtn.disabled = this.value.trim().length === 0;
});

// Send on Enter
messageInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendBtn.addEventListener('click', sendMessage);

// Suggestions
document.querySelectorAll('.suggestion').forEach(btn => {
  btn.addEventListener('click', () => {
    messageInput.value = btn.dataset.query;
    messageInput.dispatchEvent(new Event('input'));
    sendMessage();
  });
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  // Hide welcome, show messages
  welcomeScreen.classList.add('hidden');
  messagesContainer.classList.add('active');

  // Create chat if needed
  if (!currentChatId) {
    currentChatId = Date.now();
    chats.unshift({
      id: currentChatId,
      title: text.substring(0, 30) + (text.length > 30 ? '...' : ''),
      messages: []
    });
  }

  // Add user message
  addMessage(text, 'user');
  saveMessage(text, 'user');

  // Clear input
  messageInput.value = '';
  messageInput.style.height = 'auto';
  charCount.textContent = '0/2000';
  sendBtn.disabled = true;

  // Show typing
  typingIndicator.classList.add('active');
  scrollToBottom();

  // Simulate AI response
  setTimeout(() => {
    typingIndicator.classList.remove('active');
    const response = getAIResponse(text);
    addMessage(response, 'assistant');
    saveMessage(response, 'assistant');
  }, 1500 + Math.random() * 1000);
}

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  msg.innerHTML = `
    <div class="message-avatar">
      <i class="${sender === 'user' ? 'ri-user-3-fill' : 'ri-compass-3-fill'}"></i>
    </div>
    <div class="message-content">
      <div class="message-bubble">${text}</div>
      <div class="message-time">${getTime()}</div>
    </div>
  `;
  messagesContainer.appendChild(msg);
  scrollToBottom();
}

function saveMessage(text, sender) {
  const chat = chats.find(c => c.id === currentChatId);
  if (chat) {
    chat.messages.push({ text, sender, time: new Date().toISOString() });
    localStorage.setItem('travescape_chats', JSON.stringify(chats));
    loadChatHistory();
  }
}

function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
  setTimeout(() => {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 100);
}

function getAIResponse(query) {
  const q = query.toLowerCase();
  
  if (q.includes('japan')) {
    return "Japan is an incredible destination! 🌸 For a 7-day trip, I recommend:\n\n• Days 1-3: Tokyo - Explore Shibuya, Senso-ji Temple, and try amazing ramen\n• Days 4-5: Kyoto - Visit Fushimi Inari Shrine, Arashiyama Bamboo Grove\n• Days 6-7: Osaka - Experience Dotonbori, try street food\n\nBest time to visit: March-May (cherry blossoms) or Oct-Nov (autumn leaves). Budget around $150-200/day for mid-range travel.";
  }
  
  if (q.includes('beach') || q.includes('southeast asia')) {
    return "Southeast Asia has stunning beaches! 🏖️ Here are my top picks:\n\n1. **Palawan, Philippines** - El Nido & Coron have pristine lagoons\n2. **Krabi, Thailand** - Railay Beach for rock climbing & beauty\n3. **Bali, Indonesia** - Great mix of beaches, culture & nightlife\n4. **Perhentian Islands, Malaysia** - Amazing snorkeling\n5. **Phu Quoc, Vietnam** - Rapidly developing paradise\n\nBest time: November to April (dry season). Budget: $40-80/day.";
  }
  
  if (q.includes('budget') || q.includes('europe')) {
    return "Looking for budget-friendly European gems? 🇪🇺 Here are my recommendations:\n\n• **Portugal** - Lisbon & Porto are affordable with amazing food\n• **Poland** - Krakow is beautiful and incredibly cheap\n• **Czech Republic** - Prague offers great value\n• **Hungary** - Budapest has thermal baths & vibrant nightlife\n• **Greece** - Thessaloniki is cheaper than islands\n\nPro tip: Travel in shoulder season (April-May or Sep-Oct) for best prices!";
  }
  
  if (q.includes('adventure') || q.includes('new zealand')) {
    return "New Zealand is an adventurer's paradise! 🏞️ Top activities:\n\n• **Queenstown** - Bungee jumping, skydiving, jet boating\n• **Milford Sound** - Kayaking among fjords\n• **Rotorua** - Zorbing & geothermal wonders\n• **Franz Josef** - Glacier hiking\n• **Abel Tasman** - Sea kayaking & coastal hiking\n\nI recommend at least 2-3 weeks to explore both islands. Rent a campervan for the ultimate freedom!";
  }
  
  return "That's a great question! 🌍 I'd love to help you plan your trip. Could you tell me more about:\n\n• Your preferred travel dates?\n• Budget range per day?\n• Interests (adventure, relaxation, culture, food)?\n• Any must-see places?\n\nWith these details, I can create a personalized itinerary just for you!";
}

// New chat
newChatBtn.addEventListener('click', () => {
  currentChatId = null;
  messagesContainer.innerHTML = '';
  messagesContainer.classList.remove('active');
  welcomeScreen.classList.remove('hidden');
});

// Load chat history
function loadChatHistory() {
  historyList.innerHTML = '';
  chats.forEach(chat => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <span>${chat.title}</span>
      <button class="delete-btn" data-id="${chat.id}"><i class="ri-delete-bin-line"></i></button>
    `;
    item.addEventListener('click', (e) => {
      if (!e.target.closest('.delete-btn')) loadChat(chat.id);
    });
    item.querySelector('.delete-btn').addEventListener('click', () => deleteChat(chat.id));
    historyList.appendChild(item);
  });
}

function loadChat(id) {
  const chat = chats.find(c => c.id === id);
  if (!chat) return;
  
  currentChatId = id;
  welcomeScreen.classList.add('hidden');
  messagesContainer.classList.add('active');
  messagesContainer.innerHTML = '';
  
  chat.messages.forEach(m => addMessage(m.text, m.sender));
}

function deleteChat(id) {
  chats = chats.filter(c => c.id !== id);
  localStorage.setItem('travescape_chats', JSON.stringify(chats));
  if (currentChatId === id) {
    currentChatId = null;
    messagesContainer.innerHTML = '';
    messagesContainer.classList.remove('active');
    welcomeScreen.classList.remove('hidden');
  }
  loadChatHistory();
}

// Initialize
loadChatHistory();
messageInput.focus();
