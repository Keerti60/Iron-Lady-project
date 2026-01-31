// Main Application Logic for Iron Lady AI Program Advisor
class IronLadyApp {
    constructor() {
        this.aiEngine = new AIEngine();
        this.chatContainer = document.getElementById('chatContainer');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.chatToggleBtn = document.getElementById('chatToggleBtn');
        this.closeChatBtn = document.getElementById('closeChatBtn');
        this.startChatBtn = document.getElementById('startChatBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.notificationBadge = document.querySelector('.notification-badge');
        
        this.init();
    }

    init() {
        this.attachEventListeners();
        this.loadConversationHistory();
        this.setupQuickActions();
        this.setupProgramCards();
    }

    attachEventListeners() {
        // Chat toggle
        this.chatToggleBtn.addEventListener('click', () => this.toggleChat());
        this.closeChatBtn.addEventListener('click', () => this.toggleChat());
        this.startChatBtn.addEventListener('click', () => this.openChat());

        // Send message
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Auto-resize input
        this.chatInput.addEventListener('input', () => {
            this.chatInput.style.height = 'auto';
            this.chatInput.style.height = this.chatInput.scrollHeight + 'px';
        });
    }

    setupQuickActions() {
        const quickActionBtns = document.querySelectorAll('.quick-action-btn');
        quickActionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleQuickAction(action);
            });
        });
    }

    setupProgramCards() {
        const programCards = document.querySelectorAll('.program-card');
        programCards.forEach(card => {
            const learnMoreBtn = card.querySelector('.learn-more-btn');
            learnMoreBtn.addEventListener('click', () => {
                const program = card.dataset.program;
                this.openChat();
                setTimeout(() => {
                    this.handleQuickAction(program);
                }, 500);
            });
        });
    }

    handleQuickAction(action) {
        const actionMessages = {
            explore: "I'd like to explore your programs",
            pricing: "Can you tell me about pricing?",
            success: "I'd love to hear some success stories",
            recommend: "Can you recommend a program for me?",
            leadership: "Tell me about the Iron Lady Leadership program",
            investor: "Tell me about the Investor Ready program",
            speaker: "Tell me about the Million Dollar Speaker program"
        };

        const message = actionMessages[action] || action;
        this.sendMessage(message);
    }

    toggleChat() {
        this.chatContainer.classList.toggle('active');
        
        if (this.chatContainer.classList.contains('active')) {
            this.chatInput.focus();
            this.hideNotificationBadge();
        }
    }

    openChat() {
        this.chatContainer.classList.add('active');
        this.chatInput.focus();
        this.hideNotificationBadge();
    }

    hideNotificationBadge() {
        if (this.notificationBadge) {
            this.notificationBadge.style.display = 'none';
        }
    }

    async sendMessage(messageText = null) {
        const text = messageText || this.chatInput.value.trim();
        
        if (!text) return;

        // Clear input
        this.chatInput.value = '';
        this.chatInput.style.height = 'auto';

        // Add user message to UI
        this.addMessageToUI(text, 'user');

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI processing delay
        await this.delay(1000 + Math.random() * 1000);

        // Get AI response
        const response = this.aiEngine.processMessage(text);

        // Hide typing indicator
        this.hideTypingIndicator();

        // Add AI response to UI
        this.addMessageToUI(response.text, 'bot', response);

        // Handle special response types
        if (response.suggestions) {
            this.addSuggestionsToUI(response.suggestions);
        }

        if (response.type === 'program') {
            this.addProgramCardToChat(response.program);
        }

        if (response.type === 'lead_capture') {
            this.addLeadCaptureForm();
        }

        // Save conversation
        this.saveConversationHistory();

        // Scroll to bottom
        this.scrollToBottom();
    }

    addMessageToUI(text, sender, metadata = {}) {
        // Remove welcome message if it exists
        const welcomeMessage = this.chatMessages.querySelector('.welcome-message');
        if (welcomeMessage && sender === 'user') {
            welcomeMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';

        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = this.formatMessage(text);

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessage(text) {
        // Convert markdown-style formatting to HTML
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');

        return formatted;
    }

    addSuggestionsToUI(suggestions) {
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'quick-actions';
        suggestionsDiv.style.marginTop = '1rem';

        suggestions.forEach(suggestion => {
            const btn = document.createElement('button');
            btn.className = 'quick-action-btn';
            btn.textContent = suggestion;
            btn.addEventListener('click', () => {
                this.sendMessage(suggestion);
                suggestionsDiv.remove();
            });
            suggestionsDiv.appendChild(btn);
        });

        this.chatMessages.appendChild(suggestionsDiv);
        this.scrollToBottom();
    }

    addProgramCardToChat(programId) {
        const program = PROGRAMS_DATA[programId];
        if (!program) return;

        const cardDiv = document.createElement('div');
        cardDiv.className = 'recommendation-card';
        cardDiv.innerHTML = `
            <h4>${program.icon} ${program.name}</h4>
            <p><strong>${program.tagline}</strong></p>
            <p>${program.description}</p>
            <div class="program-match">
                <span class="match-percentage">95%</span>
                <span>Match for your goals</span>
            </div>
        `;

        this.chatMessages.appendChild(cardDiv);
        this.scrollToBottom();
    }

    addLeadCaptureForm() {
        const formDiv = document.createElement('div');
        formDiv.className = 'lead-capture-form';
        formDiv.style.cssText = `
            background: var(--card-bg);
            padding: 1.5rem;
            border-radius: var(--radius-md);
            margin-top: 1rem;
        `;
        
        formDiv.innerHTML = `
            <h4 style="margin-bottom: 1rem;">Get Your Application Link</h4>
            <input 
                type="email" 
                id="leadEmail" 
                placeholder="your@email.com"
                style="
                    width: 100%;
                    padding: 0.8rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: var(--radius-sm);
                    color: var(--text-primary);
                    margin-bottom: 1rem;
                "
            />
            <button 
                id="submitLead"
                style="
                    width: 100%;
                    padding: 0.8rem;
                    background: var(--gradient-primary);
                    border: none;
                    border-radius: var(--radius-sm);
                    color: var(--text-primary);
                    font-weight: 600;
                    cursor: pointer;
                "
            >
                Send Application Link
            </button>
        `;

        this.chatMessages.appendChild(formDiv);
        this.scrollToBottom();

        // Handle form submission
        const submitBtn = formDiv.querySelector('#submitLead');
        submitBtn.addEventListener('click', () => {
            const email = formDiv.querySelector('#leadEmail').value;
            if (this.validateEmail(email)) {
                this.submitLead(email);
                formDiv.remove();
                this.addMessageToUI(
                    `Perfect! I've sent the application link to ${email}. Check your inbox in the next few minutes. Our team will also reach out to schedule your strategy call. Excited for your journey! 🎉`,
                    'bot'
                );
            } else {
                alert('Please enter a valid email address');
            }
        });
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    submitLead(email) {
        // In a real application, this would send to a backend
        const leadData = {
            email: email,
            timestamp: new Date(),
            conversationHistory: this.aiEngine.getContext(),
            source: 'AI Program Advisor'
        };

        // Save to localStorage for demo
        const leads = JSON.parse(localStorage.getItem('ironLadyLeads') || '[]');
        leads.push(leadData);
        localStorage.setItem('ironLadyLeads', JSON.stringify(leads));

        console.log('Lead captured:', leadData);
    }

    showTypingIndicator() {
        this.typingIndicator.classList.add('active');
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.typingIndicator.classList.remove('active');
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    saveConversationHistory() {
        const context = this.aiEngine.getContext();
        localStorage.setItem('ironLadyConversation', JSON.stringify(context));
    }

    loadConversationHistory() {
        const saved = localStorage.getItem('ironLadyConversation');
        if (saved) {
            try {
                const context = JSON.parse(saved);
                // Restore conversation if recent (within 24 hours)
                const lastMessage = context.history[context.history.length - 1];
                if (lastMessage) {
                    const hoursSince = (new Date() - new Date(lastMessage.timestamp)) / 1000 / 60 / 60;
                    if (hoursSince < 24) {
                        this.aiEngine.conversationHistory = context.history;
                        this.aiEngine.userProfile = context.profile;
                        // Optionally restore messages to UI
                    }
                }
            } catch (e) {
                console.error('Error loading conversation history:', e);
            }
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.ironLadyApp = new IronLadyApp();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add parallax effect to hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 500);
        }
    });
});
