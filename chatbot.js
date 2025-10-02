// --- Simple Chatbot Logic (chatbot.js) ---

function initChatbot() {
    const container = document.getElementById('chatbot-container');

    // --- 1. Chatbot Button ---
    const chatButton = document.createElement('div');
    chatButton.className = 'chatbot-button bg-yellow-600 text-white';
    chatButton.id = 'chatButton';
    chatButton.innerHTML = `
        <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 4v-4z"></path></svg>
    `;

    // --- 2. Chatbot Interface Modal (Hidden by default) ---
    const chatModal = document.createElement('div');
    chatModal.id = 'chatModal';
    chatModal.className = 'fixed bottom-[100px] right-5 w-80 h-96 bg-gray-900 border-2 border-yellow-500 rounded-lg shadow-2xl z-50 hidden flex-col transition duration-300';
    chatModal.innerHTML = `
        <div class="p-3 bg-gray-800 flex justify-between items-center border-b border-gray-700">
            <h3 class="text-white font-semibold">KeyCloning Assistant</h3>
            <button id="closeChat" class="text-gray-400 hover:text-white transition">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
        <div id="chatMessages" class="flex-grow p-3 overflow-y-auto space-y-2 text-sm">
            <div class="text-yellow-400">
                <span class="bg-gray-700 p-2 rounded-lg inline-block">Hello! I'm your Key Cloning assistant. How can I help you today?</span>
            </div>
            <div class="text-yellow-400">
                <span class="bg-gray-700 p-2 rounded-lg inline-block">Note: For prices, please use the "Make and Model" page.</span>
            </div>
        </div>
        <div class="p-3 border-t border-gray-700">
            <input type="text" id="chatInput" placeholder="Type your message..." class="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-yellow-500">
        </div>
    `;

    // --- 3. Append to container and set events ---
    container.appendChild(chatModal);
    container.appendChild(chatButton);

    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const closeChatButton = document.getElementById('closeChat');

    // Toggle Chat Modal visibility
    chatButton.addEventListener('click', () => {
        chatModal.classList.toggle('hidden');
        if (!chatModal.classList.contains('hidden')) {
            chatModal.style.display = 'flex'; // Ensure it displays as flex for column layout
            chatInput.focus();
        } else {
            chatModal.style.display = 'none';
        }
    });

    closeChatButton.addEventListener('click', () => {
        chatModal.classList.add('hidden');
        chatModal.style.display = 'none';
    });

    // Simple message handling simulation
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && chatInput.value.trim() !== '') {
            const userMessage = chatInput.value.trim();
            
            // Add user message
            const userMsgDiv = document.createElement('div');
            userMsgDiv.className = 'text-right text-white';
            userMsgDiv.innerHTML = `<span class="bg-yellow-600 p-2 rounded-lg inline-block max-w-[80%]">${userMessage}</span>`;
            chatMessages.appendChild(userMsgDiv);
            
            // Simple auto-response
            setTimeout(() => {
                const botMsgDiv = document.createElement('div');
                botMsgDiv.className = 'text-yellow-400';
                botMsgDiv.innerHTML = `<span class="bg-gray-700 p-2 rounded-lg inline-block max-w-[80%]">I see you asked about "${userMessage}". Since I'm a demo, please check the **<a href="contact.html" class="text-yellow-500 underline">Contact Us</a>** page for support!</span>`;
                chatMessages.appendChild(botMsgDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 500);

            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    });
}

// Initialize the chatbot once the DOM is loaded
document.addEventListener('DOMContentLoaded', initChatbot);