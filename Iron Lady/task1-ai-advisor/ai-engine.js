// AI Engine for Iron Lady Program Advisor
class AIEngine {
    constructor() {
        this.conversationHistory = [];
        this.userProfile = {
            goals: [],
            experience: null,
            budget: null,
            timeline: null,
            interests: []
        };
        this.currentIntent = null;
    }

    // Analyze user message and determine intent
    analyzeIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        // Intent patterns
        const intents = {
            greeting: /^(hi|hello|hey|good morning|good afternoon|good evening)/i,
            pricing: /(price|cost|how much|investment|payment|afford|expensive)/i,
            programs: /(program|course|training|what do you offer|options|available)/i,
            leadership: /(leadership|leader|executive|manage|team|influence)/i,
            investor: /(investor|funding|raise|capital|pitch|venture|vc)/i,
            speaker: /(speak|speaker|speaking|stage|keynote|presentation|talk)/i,
            success: /(success|result|testimonial|review|graduate|outcome)/i,
            timeline: /(when|start|duration|how long|timeline|schedule)/i,
            eligibility: /(qualify|eligible|right for me|good fit|should i)/i,
            recommendation: /(recommend|suggest|which program|best for me|help me choose)/i,
            application: /(apply|enroll|join|sign up|register|get started)/i,
            comparison: /(difference|compare|versus|vs|better)/i,
            guarantee: /(guarantee|refund|risk|money back)/i,
            support: /(support|help|coaching|mentoring)/i
        };

        for (const [intent, pattern] of Object.entries(intents)) {
            if (pattern.test(lowerMessage)) {
                return intent;
            }
        }

        return 'general';
    }

    // Extract user goals and preferences from message
    extractUserInfo(message) {
        const lowerMessage = message.toLowerCase();
        
        // Extract goals
        if (lowerMessage.includes('raise') || lowerMessage.includes('funding')) {
            this.userProfile.interests.push('investor');
        }
        if (lowerMessage.includes('leadership') || lowerMessage.includes('executive')) {
            this.userProfile.interests.push('leadership');
        }
        if (lowerMessage.includes('speak') || lowerMessage.includes('brand')) {
            this.userProfile.interests.push('speaker');
        }

        // Extract experience level
        if (lowerMessage.includes('beginner') || lowerMessage.includes('new') || lowerMessage.includes('starting')) {
            this.userProfile.experience = 'beginner';
        } else if (lowerMessage.includes('experienced') || lowerMessage.includes('senior') || lowerMessage.includes('executive')) {
            this.userProfile.experience = 'advanced';
        }

        // Extract budget concerns
        if (lowerMessage.includes('budget') || lowerMessage.includes('affordable') || lowerMessage.includes('payment plan')) {
            this.userProfile.budget = 'flexible';
        }
    }

    // Generate AI response based on intent
    generateResponse(userMessage, intent) {
        this.extractUserInfo(userMessage);
        
        const responses = {
            greeting: () => {
                return {
                    text: "Hello! I'm thrilled to connect with you. I'm here to help you discover the perfect Iron Lady program to accelerate your journey. Whether you're looking to elevate your leadership, raise capital, or build your speaking career, I can guide you to the right path. What brings you here today?",
                    suggestions: ['Explore Programs', 'Get a Recommendation', 'See Success Stories']
                };
            },

            pricing: () => {
                return {
                    text: "Great question! Our programs are an investment in your future. Here's an overview:\n\n💎 **Investor Ready**: $12,000 (8 weeks)\n👑 **Iron Lady Leadership**: $15,000 (12 weeks)\n🎤 **Million Dollar Speaker**: $10,000 (10 weeks)\n\nAll programs offer flexible payment plans (3-6 months) and come with a 14-day satisfaction guarantee. Most graduates see a 3-5x ROI within the first year. Which program interests you most?",
                    type: 'pricing'
                };
            },

            programs: () => {
                return {
                    text: "We offer three transformative programs designed for ambitious women:\n\n**👑 Iron Lady Leadership** - For executives and entrepreneurs ready to amplify their influence and impact\n\n**💎 Investor Ready** - For founders preparing to raise capital and build investor relationships\n\n**🎤 Million Dollar Speaker** - For experts ready to monetize their knowledge through speaking\n\nEach program combines world-class training, exclusive community, and personalized support. What area are you most interested in developing?",
                    suggestions: ['Leadership', 'Fundraising', 'Speaking']
                };
            },

            leadership: () => {
                const program = PROGRAMS_DATA.leadership;
                return {
                    text: `**${program.icon} ${program.name}**\n\n${program.description}\n\n**What You'll Achieve:**\n${program.outcomes.slice(0, 3).map(o => `• ${o}`).join('\n')}\n\n**Investment:** ${program.investment} | **Duration:** ${program.duration}\n\nThis program is perfect for mid to senior-level executives and entrepreneurs scaling their businesses. Would you like to know more about the curriculum or hear from our graduates?`,
                    type: 'program',
                    program: 'leadership'
                };
            },

            investor: () => {
                const program = PROGRAMS_DATA.investor;
                return {
                    text: `**${program.icon} ${program.name}**\n\n${program.description}\n\n**What You'll Achieve:**\n${program.outcomes.slice(0, 3).map(o => `• ${o}`).join('\n')}\n\n**Investment:** ${program.investment} | **Duration:** ${program.duration}\n\nOur graduates have raised over $50M in funding. One recent graduate raised $2.5M within 6 weeks of completing the program! Ready to learn more?`,
                    type: 'program',
                    program: 'investor'
                };
            },

            speaker: () => {
                const program = PROGRAMS_DATA.speaker;
                return {
                    text: `**${program.icon} ${program.name}**\n\n${program.description}\n\n**What You'll Achieve:**\n${program.outcomes.slice(0, 3).map(o => `• ${o}`).join('\n')}\n\n**Investment:** ${program.investment} | **Duration:** ${program.duration}\n\nOur speakers command $15-25K per keynote and have landed TEDx talks, book deals, and media features. Interested in transforming your expertise into a speaking business?`,
                    type: 'program',
                    program: 'speaker'
                };
            },

            success: () => {
                const story = SUCCESS_STORIES[Math.floor(Math.random() * SUCCESS_STORIES.length)];
                return {
                    text: `Our graduates achieve remarkable results! Here's one inspiring story:\n\n**${story.name}** - ${story.role}\n*Program: ${story.program}*\n\n"${story.story}"\n\n**Result: ${story.result}**\n\nThis is just one of many success stories. Our average graduate sees a 3-5x ROI within the first year. What kind of results are you looking to achieve?`,
                    type: 'success'
                };
            },

            recommendation: () => {
                return {
                    text: "I'd love to recommend the perfect program for you! To give you the best guidance, let me ask:\n\n1️⃣ What's your primary goal right now?\n   • Elevate my leadership and influence\n   • Raise capital for my business\n   • Build a speaking career\n\n2️⃣ Where are you in your journey?\n   • Just starting out\n   • Growing and scaling\n   • Established and ready to level up\n\nShare what resonates with you!",
                    type: 'questionnaire'
                };
            },

            timeline: () => {
                return {
                    text: "Perfect timing! Here's what you need to know:\n\n📅 **Next Cohort Starts:** February 15, 2026\n⏱️ **Application Deadline:** February 8, 2026\n\n**Program Durations:**\n• Investor Ready: 8 weeks\n• Million Dollar Speaker: 10 weeks\n• Iron Lady Leadership: 12 weeks\n\nWe accept applications on a rolling basis, but spots fill quickly. Our cohorts are intentionally small (15-20 women) to ensure personalized attention. Ready to apply?",
                    suggestions: ['Apply Now', 'Learn More', 'Speak to Advisor']
                };
            },

            application: () => {
                return {
                    text: "Fantastic! I'm excited for you. Here's how to get started:\n\n**Step 1:** Complete our 5-minute application form\n**Step 2:** Schedule a strategy call with our team\n**Step 3:** If it's a mutual fit, secure your spot\n\nTo ensure the best experience, we carefully select participants who are committed to transformation. \n\nWhat's the best email to send your application link?",
                    type: 'lead_capture',
                    suggestions: ['Enter Email']
                };
            },

            guarantee: () => {
                return {
                    text: "We stand behind our programs with a **14-day satisfaction guarantee**. \n\nHere's how it works:\n• Attend the first two sessions\n• Complete the initial assignments\n• If you feel it's not the right fit, we'll provide a full refund\n\nAfter 14 days, we're committed to your success and expect the same commitment from you. Our graduates achieve results because they show up and do the work.\n\nWhat other questions do you have?",
                    type: 'info'
                };
            },

            comparison: () => {
                return {
                    text: "Great question! Here's a quick comparison:\n\n**👑 Leadership** - Best for executives & entrepreneurs scaling teams\n**💎 Investor Ready** - Best for founders raising capital\n**🎤 Speaker** - Best for experts monetizing their knowledge\n\nAll programs include:\n✓ Live coaching & training\n✓ Exclusive community access\n✓ Personalized feedback\n✓ Lifetime alumni network\n\nThe main difference is the specific skill set and outcome. What's your primary goal right now?",
                    suggestions: ['Leadership', 'Fundraising', 'Speaking']
                };
            },

            general: () => {
                return {
                    text: "That's a great question! I want to make sure I give you the most helpful information. Could you tell me more about:\n\n• What you're hoping to achieve?\n• What challenges you're currently facing?\n• What success looks like for you?\n\nThis will help me guide you to the right resources and program.",
                    type: 'clarification'
                };
            }
        };

        const responseGenerator = responses[intent] || responses.general;
        return responseGenerator();
    }

    // Recommend program based on user profile
    recommendProgram() {
        const interests = this.userProfile.interests;
        
        if (interests.includes('investor')) {
            return {
                program: 'investor',
                match: 95,
                reason: 'Based on your interest in fundraising and investor relations'
            };
        } else if (interests.includes('leadership')) {
            return {
                program: 'leadership',
                match: 92,
                reason: 'Based on your leadership and executive goals'
            };
        } else if (interests.includes('speaker')) {
            return {
                program: 'speaker',
                match: 90,
                reason: 'Based on your interest in speaking and personal branding'
            };
        }
        
        // Default recommendation
        return {
            program: 'leadership',
            match: 85,
            reason: 'A great starting point for ambitious women leaders'
        };
    }

    // Process user message and generate response
    processMessage(userMessage) {
        // Add to conversation history
        this.conversationHistory.push({
            role: 'user',
            message: userMessage,
            timestamp: new Date()
        });

        // Analyze intent
        const intent = this.analyzeIntent(userMessage);
        this.currentIntent = intent;

        // Generate response
        const response = this.generateResponse(userMessage, intent);

        // Add to conversation history
        this.conversationHistory.push({
            role: 'assistant',
            message: response.text,
            intent: intent,
            timestamp: new Date()
        });

        return response;
    }

    // Get conversation context
    getContext() {
        return {
            history: this.conversationHistory,
            profile: this.userProfile,
            intent: this.currentIntent
        };
    }

    // Reset conversation
    reset() {
        this.conversationHistory = [];
        this.userProfile = {
            goals: [],
            experience: null,
            budget: null,
            timeline: null,
            interests: []
        };
        this.currentIntent = null;
    }
}

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIEngine;
}
