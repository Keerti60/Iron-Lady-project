// Main Application Controller for Iron Lady LMS
class IronLadyLMS {
    constructor() {
        // Initialize managers
        this.dataStore = new DataStore();
        this.learnerManager = new LearnerManager(this.dataStore);
        this.enrollmentManager = new EnrollmentManager(this.dataStore, this.learnerManager);
        this.paymentTracker = new PaymentTracker(this.dataStore);
        this.reports = new Reports(this.dataStore, this.enrollmentManager);

        // DOM elements
        this.modalContainer = document.getElementById('modalContainer');
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.loadDashboard();
        this.loadLearners();
        this.loadEnrollments();
        this.loadReports();
    }

    // Setup navigation
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.navigateToPage(page);
            });
        });
    }

    // Navigate to page
    navigateToPage(pageName) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        // Show page
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(`${pageName}-page`).classList.add('active');

        // Refresh page data
        if (pageName === 'dashboard') this.loadDashboard();
        if (pageName === 'learners') this.loadLearners();
        if (pageName === 'enrollments') this.loadEnrollments();
        if (pageName === 'reports') this.loadReports();
    }

    // Setup event listeners
    setupEventListeners() {
        // Add learner button
        document.getElementById('addLearnerBtn').addEventListener('click', () => {
            this.showLearnerModal();
        });

        // Add enrollment button
        document.getElementById('addEnrollmentBtn').addEventListener('click', () => {
            this.showEnrollmentModal();
        });

        // Quick enroll button
        document.getElementById('quickEnrollBtn').addEventListener('click', () => {
            this.showEnrollmentModal();
        });

        // Export report button
        document.getElementById('exportReportBtn').addEventListener('click', () => {
            this.reports.exportToJSON();
        });

        // Search learners
        document.getElementById('searchLearners').addEventListener('input', (e) => {
            this.searchLearners(e.target.value);
        });

        // Search enrollments
        document.getElementById('searchEnrollments').addEventListener('input', (e) => {
            this.searchEnrollments();
        });

        // Filter enrollments by program
        document.getElementById('filterProgram').addEventListener('change', () => {
            this.searchEnrollments();
        });
    }

    // Load dashboard
    loadDashboard() {
        const stats = this.reports.getDashboardStats();
        
        // Update stat cards
        document.getElementById('totalLearners').textContent = stats.totalLearners;
        document.getElementById('activeEnrollments').textContent = stats.activeEnrollments;
        document.getElementById('totalRevenue').textContent = this.formatCurrency(stats.totalRevenue);
        document.getElementById('completionRate').textContent = stats.completionRate + '%';

        // Load recent enrollments
        const recentEnrollments = this.reports.getRecentEnrollments(5);
        const recentEnrollmentsContainer = document.getElementById('recentEnrollments');
        
        if (recentEnrollments.length === 0) {
            recentEnrollmentsContainer.innerHTML = '<p class="empty-state">No recent enrollments</p>';
        } else {
            recentEnrollmentsContainer.innerHTML = recentEnrollments
                .map(e => this.reports.renderRecentEnrollmentItem(e))
                .join('');
        }

        // Load program distribution
        const programStats = this.enrollmentManager.getProgramStats();
        document.getElementById('leadershipCount').textContent = programStats.leadership;
        document.getElementById('investorCount').textContent = programStats.investor;
        document.getElementById('speakerCount').textContent = programStats.speaker;
    }

    // Load learners
    loadLearners() {
        const learnersWithStats = this.learnerManager.getLearnersWithStats();
        const tbody = document.getElementById('learnersTableBody');

        if (learnersWithStats.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No learners found. Add your first learner to get started.</td></tr>';
        } else {
            tbody.innerHTML = learnersWithStats
                .map(learner => this.learnerManager.renderLearnerRow(learner, {
                    totalEnrollments: learner.totalEnrollments,
                    activeEnrollments: learner.activeEnrollments
                }))
                .join('');
        }
    }

    // Search learners
    searchLearners(query) {
        const learners = query 
            ? this.learnerManager.searchLearners(query)
            : this.learnerManager.getAllLearners();
        
        const tbody = document.getElementById('learnersTableBody');
        
        if (learners.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No learners found.</td></tr>';
        } else {
            const learnersWithStats = learners.map(learner => {
                const enrollments = this.dataStore.getEnrollmentsByLearner(learner.id);
                return {
                    ...learner,
                    totalEnrollments: enrollments.length,
                    activeEnrollments: enrollments.filter(e => e.status === 'active').length
                };
            });

            tbody.innerHTML = learnersWithStats
                .map(learner => this.learnerManager.renderLearnerRow(learner, {
                    totalEnrollments: learner.totalEnrollments,
                    activeEnrollments: learner.activeEnrollments
                }))
                .join('');
        }
    }

    // Load enrollments
    loadEnrollments() {
        const enrollments = this.enrollmentManager.getEnrollmentsWithDetails();
        const tbody = document.getElementById('enrollmentsTableBody');

        if (enrollments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No enrollments found. Create your first enrollment to get started.</td></tr>';
        } else {
            tbody.innerHTML = enrollments
                .map(e => this.enrollmentManager.renderEnrollmentRow(e))
                .join('');
        }
    }

    // Search enrollments
    searchEnrollments() {
        const query = document.getElementById('searchEnrollments').value;
        const programFilter = document.getElementById('filterProgram').value;
        
        const enrollments = this.enrollmentManager.searchEnrollments(query, programFilter);
        const tbody = document.getElementById('enrollmentsTableBody');

        if (enrollments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No enrollments found.</td></tr>';
        } else {
            tbody.innerHTML = enrollments
                .map(e => this.enrollmentManager.renderEnrollmentRow(e))
                .join('');
        }
    }

    // Load reports
    loadReports() {
        // Load revenue by program
        const revenueByProgram = this.reports.getRevenueByProgram();
        const revenueContainer = document.getElementById('revenueByProgram');
        
        revenueContainer.innerHTML = Object.values(revenueByProgram)
            .map(program => `
                <div class="revenue-item">
                    <div class="revenue-item-info">
                        <h4>${program.icon} ${program.name}</h4>
                        <p>${program.enrollmentCount} enrollments</p>
                    </div>
                    <div class="revenue-amount">${this.formatCurrency(program.totalRevenue)}</div>
                </div>
            `)
            .join('');
    }

    // Show learner modal
    showLearnerModal(learnerId = null) {
        const learner = learnerId ? this.learnerManager.getLearner(learnerId) : null;
        const isEdit = learner !== null;

        const modalHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h2>${isEdit ? 'Edit Learner' : 'Add New Learner'}</h2>
                    <button class="modal-close" onclick="window.lmsApp.closeModal()">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
                <div class="modal-body">
                    ${this.learnerManager.renderLearnerForm(learner)}
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="window.lmsApp.closeModal()">Cancel</button>
                    <button class="btn-primary" onclick="window.lmsApp.saveLearner()">${isEdit ? 'Update' : 'Create'} Learner</button>
                </div>
            </div>
        `;

        this.modalContainer.innerHTML = modalHTML;
        this.modalContainer.classList.add('active');
    }

    // Show enrollment modal
    showEnrollmentModal(enrollmentId = null) {
        const enrollment = enrollmentId ? this.enrollmentManager.getEnrollment(enrollmentId) : null;
        const isEdit = enrollment !== null;

        const modalHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h2>${isEdit ? 'Edit Enrollment' : 'New Enrollment'}</h2>
                    <button class="modal-close" onclick="window.lmsApp.closeModal()">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
                <div class="modal-body">
                    ${this.enrollmentManager.renderEnrollmentForm(enrollment)}
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="window.lmsApp.closeModal()">Cancel</button>
                    <button class="btn-primary" onclick="window.lmsApp.saveEnrollment()">${isEdit ? 'Update' : 'Create'} Enrollment</button>
                </div>
            </div>
        `;

        this.modalContainer.innerHTML = modalHTML;
        this.modalContainer.classList.add('active');
    }

    // Close modal
    closeModal() {
        this.modalContainer.classList.remove('active');
        setTimeout(() => {
            this.modalContainer.innerHTML = '';
        }, 300);
    }

    // Save learner
    saveLearner() {
        const form = document.getElementById('learnerForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            if (data.id) {
                // Update existing learner
                this.learnerManager.updateLearner(data.id, data);
            } else {
                // Create new learner
                this.learnerManager.createLearner(data);
            }

            this.closeModal();
            this.loadLearners();
            this.loadDashboard();
            this.showNotification('Learner saved successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Save enrollment
    saveEnrollment() {
        const form = document.getElementById('enrollmentForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Convert progress to number
        data.progress = parseInt(data.progress) || 0;

        try {
            if (data.id) {
                // Update existing enrollment
                this.enrollmentManager.updateEnrollment(data.id, data);
            } else {
                // Create new enrollment
                this.enrollmentManager.createEnrollment(data);
            }

            this.closeModal();
            this.loadEnrollments();
            this.loadDashboard();
            this.showNotification('Enrollment saved successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Edit learner
    editLearner(learnerId) {
        this.showLearnerModal(learnerId);
    }

    // Delete learner
    deleteLearner(learnerId) {
        const learner = this.learnerManager.getLearner(learnerId);
        if (!learner) return;

        const confirmed = confirm(`Are you sure you want to delete ${this.learnerManager.getFullName(learner)}? This action cannot be undone.`);
        
        if (confirmed) {
            try {
                this.learnerManager.deleteLearner(learnerId);
                this.loadLearners();
                this.loadDashboard();
                this.showNotification('Learner deleted successfully!', 'success');
            } catch (error) {
                this.showNotification(error.message, 'error');
            }
        }
    }

    // Edit enrollment
    editEnrollment(enrollmentId) {
        this.showEnrollmentModal(enrollmentId);
    }

    // Delete enrollment
    deleteEnrollment(enrollmentId) {
        const enrollment = this.enrollmentManager.getEnrollment(enrollmentId);
        if (!enrollment) return;

        const confirmed = confirm('Are you sure you want to delete this enrollment? This action cannot be undone.');
        
        if (confirmed) {
            try {
                this.enrollmentManager.deleteEnrollment(enrollmentId);
                this.loadEnrollments();
                this.loadDashboard();
                this.showNotification('Enrollment deleted successfully!', 'success');
            } catch (error) {
                this.showNotification(error.message, 'error');
            }
        }
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#48BB78' : '#E53E3E'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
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

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.lmsApp = new IronLadyLMS();
});
