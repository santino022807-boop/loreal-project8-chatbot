/* L'Oréal-inspired beauty chatbot: user interface + session conversation memory.
   AI requests are sent only to the Cloudflare Worker. No API secret is used here. */
(() => {
  'use strict';
  const form = document.querySelector('#chat-form');
  const field = document.querySelector('#user-input');
  const log = document.querySelector('#messages');
  const send = document.querySelector('#send-button');
  const latest = document.querySelector('#latest-question');
  const latestText = document.querySelector('#latest-question-text');
  const status = document.querySelector('#connection-label');
  const hint = document.querySelector('#chat-hint');
  const clear = document.querySelector('#clear-chat');
  const suggestions = document.querySelector('#suggested-prompts');
  const initialHtml = log.innerHTML;
  const config = window.BEAUTY_CHAT_CONFIG || {};
  const workerUrl = typeof config.workerUrl === 'string' ? config.workerUrl.trim().replace(/\/+$/, '') : '';
  let history = [];
  let busy = false;
  const configured = /^https:\/\/[\w.-]+(?:\:[0-9]+)?(?:\/[\w/-]*)?$/i.test(workerUrl);
  status.textContent = configured ? 'AI READY TO CONNECT' : 'SETUP REQUIRED';
  status.classList.toggle('offline', !configured);
  if (!configured) hint.textContent = 'Setup required: add your Cloudflare Worker URL to config.js before using AI.';

  function makeMessage(role, text, label) {
    const article = document.createElement('article');
    article.className = `message ${role}`;
    const icon = document.createElement('div');
    icon.className = 'message-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = role === 'assistant' ? 'L✦' : 'YOU';
    const content = document.createElement('div');
    content.className = 'message-content';
    const name = document.createElement('div');
    name.className = 'message-author';
    name.textContent = label || (role === 'assistant' ? 'BEAUTY ADVISOR' : 'YOU');
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    // textContent makes user and model content safe from injected HTML.
    bubble.textContent = text;
    content.append(name, bubble);
    article.append(icon, content);
    log.append(article);
    log.scrollTop = log.scrollHeight;
    return article;
  }

  function setLoading(value) {
    busy = value;
    send.disabled = value;
    field.disabled = value;
    send.classList.toggle('loading', value);
    status.textContent = value ? 'THINKING…' : (configured ? 'AI CONNECTED' : 'SETUP REQUIRED');
  }

  async function submitQuestion(question) {
    const text = question.trim();
    if (!text || busy) return;
    if (text.length > 1200) { makeMessage('assistant', 'Please keep your question under 1,200 characters.'); return; }
    field.value = '';
    field.style.height = '';
    latest.hidden = false;
    latestText.textContent = text; // Latest-question display resets for each new query.
    makeMessage('user', text);
    suggestions.hidden = true;

    if (!configured) {
      makeMessage('assistant', 'The interface is ready, but AI replies are not connected yet. Deploy the Cloudflare Worker, add its URL in config.js, and refresh this page. Your OpenAI key belongs ONLY in the Worker secret settings.');
      return;
    }

    history.push({ role: 'user', content: text });
    setLoading(true);
    const pending = makeMessage('assistant', 'Thinking about your beauty question…', 'BEAUTY ADVISOR');
    pending.classList.add('pending');
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);
      let response;
      try {
        response = await fetch(workerUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.slice(-14) }),
          signal: controller.signal
        });
      } finally { clearTimeout(timeout); }
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : `Server responded with HTTP ${response.status}`);
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('AI returned an empty answer.');
      pending.remove();
      makeMessage('assistant', data.reply.trim());
      history.push({ role: 'assistant', content: data.reply.trim() });
      history = history.slice(-14);
    } catch (error) {
      pending.remove();
      history.pop(); // Failed user messages should not distort future conversational context.
      const detail = error.name === 'AbortError' ? 'The request timed out. Try again.' : error.message;
      makeMessage('assistant', `I couldn't complete that request. ${detail} Please check your Worker deployment and API key.`);
    } finally {
      setLoading(false);
      field.focus();
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    submitQuestion(field.value);
  });
  field.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  field.addEventListener('input', () => {
    field.style.height = 'auto';
    field.style.height = `${Math.min(field.scrollHeight, 144)}px`;
  });
  document.querySelectorAll('[data-prompt]').forEach(button => {
    button.addEventListener('click', () => {
      const prompt = button.getAttribute('data-prompt');
      document.querySelector('#chat').scrollIntoView({ behavior: 'smooth', block: 'start' });
      submitQuestion(prompt);
    });
  });
  clear.addEventListener('click', () => {
    history = [];
    log.innerHTML = initialHtml;
    latest.hidden = true;
    latestText.textContent = '';
    suggestions.hidden = false;
    field.value = '';
    hint.textContent = configured ? 'Beauty-related questions only. AI responses may contain errors.' : 'Setup required: add your Cloudflare Worker URL to config.js before using AI.';
    field.focus();
  });
})();
