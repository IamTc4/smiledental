/* ============================================
   DentAI — Global Components JS
   AI Chatbot Widget + WhatsApp Button + Nav
   ============================================ */

(function() {
  'use strict';

  /* ── 1. NAV SCROLL EFFECT ── */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ── 2. HAMBURGER MOBILE MENU ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (hamburger.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    }));
  }

  /* ── 3. SCROLL REVEAL ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  /* ── 4. COUNTER ANIMATION ── */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    const requestAnimation = window.requestAnimationFrame;
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimation(step);
    }
    requestAnimation(step);
  }

  /* ── 5. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── 6. WHATSAPP BUTTON ── */
  const waBtn = document.createElement('a');
  waBtn.className = 'whatsapp-btn';
  waBtn.href = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Lumina%20Dental.';
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.setAttribute('aria-label', 'Chat on WhatsApp');
  waBtn.innerHTML = `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
    <span class="whatsapp-label">Chat on WhatsApp<small>Usually replies in 5 min</small></span>
  `;
  document.body.appendChild(waBtn);

  /* ── 7. EMERGENCY MOBILE BAR ── */
  const emergBar = document.createElement('a');
  emergBar.className = 'emergency-mobile-bar';
  emergBar.href = 'tel:+919876543210';
  emergBar.innerHTML = '🚨 Dental Emergency? Call Now — +91 98765 43210';
  document.body.appendChild(emergBar);

  /* ── 8. AI CHATBOT WIDGET ── */
  const chatbotHTML = `
    <div class="chatbot-toggle" id="chatbotToggle" aria-label="Open DentAI chatbot" role="button" tabindex="0">
      <div class="chatbot-pulse"></div>
      <span class="material-symbols-outlined" style="font-size:28px">smart_toy</span>
      <div class="chatbot-badge">1</div>
    </div>
    <div class="chatbot-panel" id="chatbotPanel" role="dialog" aria-label="DentAI Chat Assistant">
      <div class="chatbot-header">
        <div class="chatbot-avatar">🦷</div>
        <div>
          <div class="chatbot-title">DentAI Assistant</div>
          <div class="chatbot-subtitle">Powered by AI · Book, Ask, Get Help</div>
        </div>
        <div class="chatbot-online" title="Online"></div>
      </div>
      <div class="chatbot-messages" id="chatMessages">
        <div class="chat-msg bot">
          <div class="chat-bubble">👋 Hi! I'm DentAI, your dental assistant. How can I help you today?</div>
          <div class="chat-quick-replies">
            <button class="quick-reply" data-flow="book">📅 Book Appointment</button>
            <button class="quick-reply" data-flow="pricing">💰 Pricing & Services</button>
            <button class="quick-reply" data-flow="emergency">🚨 Dental Emergency</button>
            <button class="quick-reply" data-flow="info">ℹ️ About the Clinic</button>
          </div>
        </div>
      </div>
      <div class="chatbot-input-area">
        <input class="chatbot-input" id="chatInput" placeholder="Type your message..." autocomplete="off">
        <button class="chatbot-send" id="chatSend" aria-label="Send message">
          <span class="material-symbols-outlined" style="font-size:20px">send</span>
        </button>
      </div>
    </div>
  `;
  const chatWrapper = document.createElement('div');
  chatWrapper.innerHTML = chatbotHTML;
  document.body.appendChild(chatWrapper);

  const chatToggle = document.getElementById('chatbotToggle');
  const chatPanel = document.getElementById('chatbotPanel');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');

  /* Toggle chatbot */
  chatToggle.addEventListener('click', () => {
    chatPanel.classList.toggle('open');
    chatToggle.classList.toggle('open');
    const icon = chatToggle.querySelector('.material-symbols-outlined');
    icon.textContent = chatPanel.classList.contains('open') ? 'close' : 'smart_toy';
    const badge = chatToggle.querySelector('.chatbot-badge');
    if (badge) badge.style.display = 'none';
    if (chatPanel.classList.contains('open')) {
      setTimeout(() => chatInput.focus(), 300);
    }
  });
  chatToggle.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') chatToggle.click(); });

  /* Conversation flows */
  const flows = {
    book: [
      { type: 'bot', text: 'Great! Let\'s book your appointment. 😊 Which treatment are you looking for?' },
      { type: 'quick', options: ['🦷 General Checkup', '⚡ Root Canal (RCT)', '✨ Teeth Whitening', '📐 Braces/Aligners', '🔩 Dental Implants', '🚨 Emergency'] },
    ],
    pricing: [
      { type: 'bot', text: 'Here are our approximate treatment costs in Mumbai:' },
      { type: 'bot', text: '• General Checkup: ₹300–500\n• Teeth Cleaning: ₹800–1500\n• RCT: ₹3000–8000\n• Whitening: ₹5000–12000\n• Braces: ₹25,000–80,000\n• Implants: ₹30,000–60,000' },
      { type: 'bot', text: 'Exact costs depend on your case. Want to book a free consultation?' },
      { type: 'quick', options: ['✅ Book Free Consultation', '📞 Call Now', '💬 Ask More Questions'] },
    ],
    emergency: [
      { type: 'bot', text: '🚨 This sounds urgent! Let me help you right away.' },
      { type: 'bot', text: 'What are you experiencing?' },
      { type: 'quick', options: ['😫 Severe Toothache', '🦷 Broken/Chipped Tooth', '🩸 Bleeding Gums', '💊 Dental Abscess', '😬 Knocked Out Tooth'] },
    ],
    info: [
      { type: 'bot', text: '🏥 Lumina Dental Clinic\n📍 Bandra West, Mumbai – 400050\n📞 +91 98765 43210\n🕒 Mon–Sat: 9 AM – 8 PM\n\nWe offer: General Dentistry, RCT, Implants, Braces, Cosmetic & Emergency care.' },
      { type: 'bot', text: 'Would you like to book an appointment or ask something else?' },
      { type: 'quick', options: ['📅 Book Now', '🗺️ Get Directions', '💬 Ask Another Question'] },
    ],
  };

  const serviceFlows = {
    '🦷 General Checkup': { text: 'Perfect! General checkups take about 30–45 mins.\n\nPlease share your preferred date and we\'ll confirm your slot.', next: 'details' },
    '⚡ Root Canal (RCT)': { text: 'Root canals at our clinic are virtually painless with our advanced numbing technique. 😌\n\nRCT typically takes 1–2 sessions of 60 min each.', next: 'details' },
    '✨ Teeth Whitening': { text: 'We offer in-chair laser whitening — results in just 1 hour! Whiter teeth by up to 8 shades. ✨', next: 'details' },
    '📐 Braces/Aligners': { text: 'We offer both traditional metal braces and Invisalign aligners. Book a free ortho consultation to find out what\'s right for you!', next: 'details' },
    '🔩 Dental Implants': { text: 'Dental implants are permanent and look completely natural. Results that last a lifetime! 😊', next: 'details' },
    '🚨 Emergency': { text: '🚨 If this is a severe emergency, please call us immediately: +91 98765 43210\n\nOtherwise, share your name and number and we\'ll call you back within 10 minutes!', next: 'details' },
  };

  let bookingState = { step: null, service: null, date: null, name: null, phone: null };

  function addMessage(type, text, quickReplies = [], delay = 0) {
    setTimeout(() => {
      if (type === 'typing') {
        const typing = document.createElement('div');
        typing.className = 'chat-msg bot'; typing.id = 'typingIndicator';
        typing.innerHTML = `<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return;
      }
      const typingEl = document.getElementById('typingIndicator');
      if (typingEl) typingEl.remove();
      const msg = document.createElement('div');
      msg.className = `chat-msg ${type}`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      bubble.style.whiteSpace = 'pre-line';
      bubble.textContent = text;
      msg.appendChild(bubble);
      if (quickReplies.length) {
        const qr = document.createElement('div');
        qr.className = 'chat-quick-replies';
        quickReplies.forEach(reply => {
          const btn = document.createElement('button');
          btn.className = 'quick-reply';
          btn.textContent = reply;
          btn.addEventListener('click', () => handleQuickReply(reply, btn));
          qr.appendChild(btn);
        });
        msg.appendChild(qr);
      }
      chatMessages.appendChild(msg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, delay);
  }

  function addTyping(delay = 0) { addMessage('typing', '', [], delay); }

  function handleQuickReply(reply, btn) {
    btn.closest('.chat-quick-replies')?.querySelectorAll('.quick-reply').forEach(b => { b.disabled = true; b.style.opacity = '.5'; });
    addMessage('user', reply);
    const dataFlow = btn.dataset.flow;
    if (dataFlow && flows[dataFlow]) {
      processFlow(flows[dataFlow]);
    } else if (serviceFlows[reply]) {
      const sf = serviceFlows[reply];
      bookingState.service = reply;
      addTyping(300);
      addMessage('bot', sf.text, [], 900);
      if (sf.next === 'details') {
        addTyping(1200);
        addMessage('bot', 'Please share your preferred date (e.g. "June 15" or "this Saturday"):', [], 1800);
        bookingState.step = 'date';
      }
    } else if (reply === '✅ Book Free Consultation' || reply === '📅 Book Now') {
      addTyping(300);
      addMessage('bot', 'Great! Let\'s get you booked. 😊\nWhat\'s your full name?', [], 900);
      bookingState.step = 'name';
    } else if (reply === '📞 Call Now') {
      addTyping(300);
      addMessage('bot', '📞 Call us directly at:\n+91 98765 43210\n\nWe\'re available Mon–Sat, 9 AM – 8 PM.\nFor emergencies, we\'re available 24/7!', [], 900);
    } else if (reply.includes('Toothache') || reply.includes('Tooth') || reply.includes('Bleeding') || reply.includes('Abscess') || reply.includes('Knocked')) {
      addTyping(300);
      addMessage('bot', '😟 I understand this is urgent. Please:\n\n1. Stay calm\n2. Rinse with warm salt water\n3. Call us immediately: +91 98765 43210\n\nOr share your number and we\'ll call you back in 10 min!', [], 900);
      addTyping(1200);
      addMessage('bot', 'What\'s your phone number so we can call you right away?', [], 1800);
      bookingState.step = 'emergency_phone';
    } else {
      addTyping(300);
      addMessage('bot', 'I\'ll connect you with our team for that! Please share your name and phone number.', [], 900);
      bookingState.step = 'name';
    }
  }

  function processFlow(flow) {
    let delay = 300;
    flow.forEach((step, i) => {
      if (step.type === 'bot') {
        addTyping(delay);
        delay += 600;
        addMessage('bot', step.text, [], delay);
        delay += 400;
      } else if (step.type === 'quick') {
        setTimeout(() => {
          const msg = document.createElement('div');
          msg.className = 'chat-msg bot';
          const qr = document.createElement('div');
          qr.className = 'chat-quick-replies';
          step.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply';
            btn.textContent = opt;
            btn.addEventListener('click', () => handleQuickReply(opt, btn));
            qr.appendChild(btn);
          });
          msg.appendChild(qr);
          chatMessages.appendChild(msg);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }, delay);
        delay += 400;
      }
    });
  }

  document.querySelectorAll('.quick-reply[data-flow]').forEach(btn => {
    btn.addEventListener('click', () => handleQuickReply(btn.textContent, btn));
  });

  function handleUserInput(text) {
    if (!text.trim()) return;
    addMessage('user', text);
    chatInput.value = '';
    const lower = text.toLowerCase();

    if (bookingState.step === 'name') {
      bookingState.name = text;
      addTyping(400);
      addMessage('bot', `Nice to meet you, ${text.split(' ')[0]}! 😊\nWhat's your phone number?`, [], 1000);
      bookingState.step = 'phone';
    } else if (bookingState.step === 'phone' || bookingState.step === 'emergency_phone') {
      bookingState.phone = text;
      addTyping(400);
      addMessage('bot', `✅ Got it! Your details:\n📛 Name: ${bookingState.name || 'Guest'}\n📞 Phone: ${text}\n\nOur team will call you within 30 minutes to confirm. Thank you! 🙏`, [], 1000);
      bookingState.step = null;
      showLeadToast(bookingState.name || 'New User', text);
    } else if (bookingState.step === 'date') {
      bookingState.date = text;
      addTyping(400);
      addMessage('bot', `Perfect! ${text} it is! 📅\nNow I just need your name and phone number to confirm the booking.`, [], 1000);
      addTyping(1200);
      addMessage('bot', 'What\'s your full name?', [], 1800);
      bookingState.step = 'name';
    } else if (lower.includes('book') || lower.includes('appointment')) {
      processFlow(flows.book);
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('fees') || lower.includes('how much')) {
      processFlow(flows.pricing);
    } else if (lower.includes('emergency') || lower.includes('pain') || lower.includes('urgent')) {
      processFlow(flows.emergency);
    } else if (lower.includes('timing') || lower.includes('hour') || lower.includes('open') || lower.includes('location') || lower.includes('address')) {
      processFlow(flows.info);
    } else if (lower.includes('rct') || lower.includes('root canal')) {
      addTyping(400);
      addMessage('bot', 'Root Canal Treatment (RCT) at Lumina Dental:\n\n• Duration: 1–2 sessions, 60 min each\n• Cost: ₹3,000 – ₹8,000\n• Pain level: Very low (advanced numbing)\n• Recovery: 24–48 hours\n\nWant to book a consultation?', ['✅ Book Consultation', '💰 Other Pricing'], 1000);
    } else if (lower.includes('whitening') || lower.includes('white')) {
      addTyping(400);
      addMessage('bot', 'Teeth Whitening options at Lumina Dental:\n\n• In-chair Laser: ₹5,000 – ₹12,000 (1 hour)\n• Take-home kit: ₹2,000 – ₹4,000\n• Results: Up to 8 shades whiter!\n\nWant to book a whitening session?', ['✅ Book Now', '💰 More Pricing'], 1000);
    } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
      addTyping(400);
      addMessage('bot', 'Hi there! 👋 Great to hear from you! How can I help you today?', ['📅 Book Appointment', '💰 Check Pricing', '🚨 Emergency Help'], 1000);
    } else {
      addTyping(400);
      addMessage('bot', 'Thanks for your message! 😊 Let me connect you with our team for a detailed answer.\n\nCould you share your name and phone number?', [], 1000);
      bookingState.step = 'name';
    }
  }

  chatSend.addEventListener('click', () => handleUserInput(chatInput.value));
  chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleUserInput(chatInput.value); });

  /* ── 9. LEAD TOAST ── */
  function showLeadToast(name, phone) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
      <div class="toast-icon"><span class="material-symbols-outlined">person_add</span></div>
      <div class="toast-text">
        <div class="toast-title">New Lead Captured! 🎯</div>
        <div class="toast-desc">${name} · ${phone}</div>
      </div>
      <span class="material-symbols-outlined toast-close">close</span>
    `;
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 6000);
  }

  /* ── 10. BEFORE/AFTER SLIDER ── */
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const after = slider.querySelector('.ba-after');
    const divider = slider.querySelector('.ba-divider');
    const handle = slider.querySelector('.ba-handle');
    let dragging = false;
    function setPosition(x) {
      const rect = slider.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      after.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = pct + '%';
      handle.style.left = pct + '%';
    }
    slider.addEventListener('mousedown', e => { dragging = true; setPosition(e.clientX); });
    slider.addEventListener('touchstart', e => { dragging = true; setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });
    window.addEventListener('touchmove', e => { if (dragging) setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mouseup', () => { dragging = false; });
    window.addEventListener('touchend', () => { dragging = false; });
  });

  /* ── 11. ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

})();
