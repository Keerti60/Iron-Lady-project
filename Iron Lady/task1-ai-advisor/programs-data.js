// Iron Lady Programs Database
const PROGRAMS_DATA = {
    leadership: {
        id: 'leadership',
        name: 'Iron Lady Leadership',
        icon: '👑',
        tagline: 'Transform into a Powerful Leader',
        description: 'Become a confident, influential leader who commands respect and drives exceptional results in your organization.',
        duration: '12 weeks',
        format: 'Hybrid (Online + In-Person Mastermind)',
        investment: '$15,000',
        outcomes: [
            'Develop unshakeable executive presence',
            'Master strategic decision-making frameworks',
            'Build high-performance teams',
            'Navigate complex organizational politics',
            'Increase your influence and impact'
        ],
        curriculum: [
            'Week 1-3: Leadership Foundations & Self-Mastery',
            'Week 4-6: Strategic Thinking & Decision Making',
            'Week 7-9: Influence, Negotiation & Communication',
            'Week 10-12: High-Performance Leadership & Legacy'
        ],
        idealFor: [
            'Mid to senior-level executives',
            'Entrepreneurs scaling their business',
            'Women transitioning into leadership roles',
            'Leaders seeking to amplify their impact'
        ],
        testimonial: {
            quote: "This program transformed not just my leadership style, but my entire approach to business. I secured a C-suite position within 3 months of graduating.",
            author: "Sarah Chen, VP of Operations"
        }
    },
    
    investor: {
        id: 'investor',
        name: 'Investor Ready',
        icon: '💎',
        tagline: 'Master the Art of Raising Capital',
        description: 'Learn how to attract investors, craft compelling pitches, and build lasting relationships that fuel your business growth.',
        duration: '8 weeks',
        format: 'Online Intensive + Live Pitch Events',
        investment: '$12,000',
        outcomes: [
            'Create a pitch deck that converts',
            'Master investor psychology and decision-making',
            'Build relationships with angel investors and VCs',
            'Negotiate favorable terms and valuations',
            'Develop a comprehensive fundraising strategy'
        ],
        curriculum: [
            'Week 1-2: Fundraising Fundamentals & Investor Mindset',
            'Week 3-4: Pitch Deck Mastery & Storytelling',
            'Week 5-6: Investor Relations & Networking',
            'Week 7-8: Term Sheets, Negotiations & Closing'
        ],
        idealFor: [
            'Startup founders seeking seed to Series A funding',
            'Entrepreneurs preparing for investor meetings',
            'Business owners exploring growth capital',
            'Women building venture-scale companies'
        ],
        testimonial: {
            quote: "I raised $2.5M in seed funding within 6 weeks of completing this program. The investor connections alone were worth 10x the investment.",
            author: "Maria Rodriguez, Founder & CEO"
        }
    },
    
    speaker: {
        id: 'speaker',
        name: 'Million Dollar Speaker',
        icon: '🎤',
        tagline: 'Build Your Brand Through Speaking',
        description: 'Transform your expertise into a profitable speaking business while building an influential personal brand.',
        duration: '10 weeks',
        format: 'Online Coaching + Live Speaking Opportunities',
        investment: '$10,000',
        outcomes: [
            'Develop signature talks that captivate audiences',
            'Master stage presence and delivery techniques',
            'Build a personal brand that attracts opportunities',
            'Create multiple revenue streams from speaking',
            'Land paid speaking engagements'
        ],
        curriculum: [
            'Week 1-3: Finding Your Voice & Signature Message',
            'Week 4-6: Stage Mastery & Delivery Excellence',
            'Week 7-8: Brand Building & Marketing',
            'Week 9-10: Business Model & Monetization'
        ],
        idealFor: [
            'Experts and thought leaders',
            'Consultants and coaches',
            'Authors and content creators',
            'Corporate professionals building side income'
        ],
        testimonial: {
            quote: "From my first paid keynote to landing a TEDx talk, this program gave me the confidence and skills to become a sought-after speaker earning $25K per engagement.",
            author: "Dr. Jennifer Williams, Keynote Speaker"
        }
    }
};

// FAQ Database
const FAQ_DATA = [
    {
        question: "What makes Iron Lady programs different?",
        answer: "Iron Lady programs are designed specifically for ambitious women who refuse to settle for mediocrity. We combine world-class training with an exclusive community of high-achieving women, personalized coaching, and real-world application. Our graduates don't just learn—they transform and achieve measurable results."
    },
    {
        question: "Do you offer payment plans?",
        answer: "Yes! We offer flexible payment plans to make our programs accessible. Most programs can be split into 3-6 monthly payments. We also accept payment via wire transfer, credit card, or business check. Contact us to discuss options that work for your situation."
    },
    {
        question: "What is the time commitment?",
        answer: "Each program varies, but expect to invest 5-10 hours per week including live sessions, coursework, and implementation. We're committed to your success, not just your attendance. The women who get the best results are those who fully commit to the process."
    },
    {
        question: "Can I join if I'm not based in the US?",
        answer: "Absolutely! We have members from over 30 countries. Our online programs are designed to accommodate different time zones, and we record all live sessions. For programs with in-person components, we host events in major cities globally."
    },
    {
        question: "What kind of results can I expect?",
        answer: "Our graduates have raised millions in funding, secured C-suite positions, landed 6-figure speaking deals, and built thriving businesses. Results vary based on your commitment and starting point, but our average graduate sees a 3-5x ROI within the first year."
    },
    {
        question: "Is there a guarantee?",
        answer: "We offer a 14-day satisfaction guarantee. If you attend the first two sessions and complete the initial assignments but feel the program isn't right for you, we'll provide a full refund. After that, we're committed to your success and expect the same commitment from you."
    }
];

// Success Stories
const SUCCESS_STORIES = [
    {
        name: "Alexandra Thompson",
        role: "CEO, TechVentures Inc.",
        program: "Investor Ready",
        result: "Raised $5M Series A",
        story: "After struggling to get investor meetings for months, I joined Investor Ready. Within 8 weeks, I had refined my pitch, built relationships with 15+ VCs, and closed a $5M Series A round.",
        image: "👩‍💼"
    },
    {
        name: "Priya Sharma",
        role: "VP of Engineering",
        program: "Iron Lady Leadership",
        result: "Promoted to C-Suite",
        story: "I was stuck at the director level for 3 years. The leadership program helped me develop executive presence and strategic thinking. I was promoted to VP within 4 months of graduating.",
        image: "👩‍💻"
    },
    {
        name: "Michelle Carter",
        role: "Professional Speaker & Author",
        program: "Million Dollar Speaker",
        result: "$250K in Speaking Revenue",
        story: "I went from speaking for free to commanding $15-25K per keynote. In my first year after the program, I generated over $250K in speaking revenue and landed a book deal.",
        image: "👩‍🏫"
    }
];

// Pricing Information
const PRICING_INFO = {
    leadership: {
        standard: "$15,000",
        vip: "$25,000 (includes 1-on-1 coaching)",
        payment_plans: "3 or 6 month payment plans available"
    },
    investor: {
        standard: "$12,000",
        vip: "$20,000 (includes investor introductions)",
        payment_plans: "3 or 6 month payment plans available"
    },
    speaker: {
        standard: "$10,000",
        vip: "$18,000 (includes speaking opportunities)",
        payment_plans: "3 or 6 month payment plans available"
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PROGRAMS_DATA, FAQ_DATA, SUCCESS_STORIES, PRICING_INFO };
}
