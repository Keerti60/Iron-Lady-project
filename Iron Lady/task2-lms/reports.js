// Reports - Analytics and reporting for Iron Lady LMS
class Reports {
    constructor(dataStore, enrollmentManager) {
        this.dataStore = dataStore;
        this.enrollmentManager = enrollmentManager;
    }

    // Get dashboard statistics
    getDashboardStats() {
        const learners = this.dataStore.getLearners();
        const enrollments = this.dataStore.getEnrollments();
        const activeEnrollments = enrollments.filter(e => e.status === 'active');
        
        // Calculate total revenue
        const totalRevenue = enrollments.reduce((sum, e) => {
            if (e.paymentStatus === 'paid') {
                return sum + e.amount;
            } else if (e.paymentStatus === 'partial') {
                return sum + (e.amount * 0.5); // Estimate 50% for partial
            }
            return sum;
        }, 0);

        // Calculate completion rate
        const completedEnrollments = enrollments.filter(e => e.status === 'completed');
        const completionRate = enrollments.length > 0 
            ? Math.round((completedEnrollments.length / enrollments.length) * 100)
            : 0;

        return {
            totalLearners: learners.length,
            activeEnrollments: activeEnrollments.length,
            totalRevenue: totalRevenue,
            completionRate: completionRate
        };
    }

    // Get recent enrollments
    getRecentEnrollments(limit = 5) {
        const enrollments = this.enrollmentManager.getEnrollmentsWithDetails();
        
        // Sort by creation date (most recent first)
        enrollments.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        return enrollments.slice(0, limit);
    }

    // Get revenue by program
    getRevenueByProgram() {
        const enrollments = this.dataStore.getEnrollments();
        const programs = this.enrollmentManager.PROGRAMS;
        
        const revenue = {};
        Object.keys(programs).forEach(key => {
            revenue[key] = {
                name: programs[key].name,
                icon: programs[key].icon,
                totalRevenue: 0,
                enrollmentCount: 0
            };
        });

        enrollments.forEach(enrollment => {
            if (revenue[enrollment.program]) {
                revenue[enrollment.program].enrollmentCount++;
                if (enrollment.paymentStatus === 'paid') {
                    revenue[enrollment.program].totalRevenue += enrollment.amount;
                } else if (enrollment.paymentStatus === 'partial') {
                    revenue[enrollment.program].totalRevenue += enrollment.amount * 0.5;
                }
            }
        });

        return revenue;
    }

    // Get enrollment trends (last 6 months)
    getEnrollmentTrends() {
        const enrollments = this.dataStore.getEnrollments();
        const months = [];
        const now = new Date();

        // Generate last 6 months
        for (let i = 5; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push({
                month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                count: 0
            });
        }

        // Count enrollments per month
        enrollments.forEach(enrollment => {
            const enrollDate = new Date(enrollment.createdAt);
            const monthKey = enrollDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            const monthData = months.find(m => m.month === monthKey);
            if (monthData) {
                monthData.count++;
            }
        });

        return months;
    }

    // Export data to JSON
    exportToJSON() {
        const data = this.dataStore.exportData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `iron-lady-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Render recent enrollment item
    renderRecentEnrollmentItem(enrollment) {
        const timeAgo = this.getTimeAgo(new Date(enrollment.createdAt));
        
        return `
            <div class="activity-item">
                <div class="activity-info">
                    <h4>${enrollment.learnerName}</h4>
                    <p>Enrolled in ${enrollment.programName}</p>
                </div>
                <span class="activity-time">${timeAgo}</span>
            </div>
        `;
    }

    // Get time ago string
    getTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);
        
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };

        for (const [unit, secondsInUnit] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / secondsInUnit);
            if (interval >= 1) {
                return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
            }
        }

        return 'Just now';
    }

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Reports;
}
