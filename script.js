 // YAHAN APNA GEMINI API KEY DAALO (FREE!)
    const GEMINI_API_KEY = 'AIzaSy...'; // <-- YAHAN APNA KEY PASTE KAR!

    const chatArea = document.querySelector('.chat-area');
    const userInput = document.getElementById('userInput');
    const sendIcon = document.getElementById('sendIcon');

    // Initial AI message
    const aiGreeting = document.createElement('div');
    aiGreeting.className = 'message ai';
    aiGreeting.textContent = 'Hello! Main  ap ka `AI hun. Kya poochna hai?';
    chatArea.appendChild(aiGreeting);

    async function askGemini(prompt, model = 'gemini-2.5-flash-latest') {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
          })
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
      } catch (error) {
        return `Error: ${error.message}. API key check kar ya free limit (5/min) exceed ho gaya!`;
      }
    }

    async function sendMessage() {
      const text = userInput.value.trim();
      if (!text) return;

      // Add user message
      const userMsg = document.createElement('div');
      userMsg.className = 'message user';
      userMsg.textContent = text;
      chatArea.appendChild(userMsg);
      userInput.value = '';

      // Scroll
      chatArea.scrollTop = chatArea.scrollHeight;

      // Typing indicator
      const typing = document.createElement('div');
      typing.className = 'message ai';
      typing.innerHTML = '<span style="opacity:0.5;">Thinking...</span>';
      chatArea.appendChild(typing);

      // Get model
      const selectedModel = document.querySelector('.model-select').value;
      const model = selectedModel === '2.5 Flash' ? 'gemini-2.5-flash-latest' :
                    selectedModel === '1.5 Pro' ? 'gemini-1.5-pro' : 'gemini-1.5-flash';

      const response = await askGemini(text, model);
      chatArea.removeChild(typing);

      const aiMsg = document.createElement('div');
      aiMsg.className = 'message ai';
      aiMsg.innerHTML = response.replace(/\n/g, '<br>');
      chatArea.appendChild(aiMsg);
      chatArea.scrollTop = chatArea.scrollHeight;
    }

    // Events
    document.addEventListener('DOMContentLoaded', () => {
      userInput.focus();
      sendIcon.addEventListener('click', sendMessage);
      userInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          sendMessage();
        }
      });
    });