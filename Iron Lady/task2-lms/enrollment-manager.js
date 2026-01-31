// Enrollment Manager - CRUD operations for enrollments
class EnrollmentManager {
    constructor(dataStore, learnerManager) {
        this.dataStore = dataStore;
        this.learnerManager = learnerManager;
        
        this.PROGRAMS = {
            leadership: {
                name: 'Iron Lady Leadership',
                duration: '12 weeks',
                price: 15000,
                icon: '👑'
            },
            investor: {
                name: 'Investor Ready',
                duration: '8 weeks',
                price: 12000,
                icon: '💎'
            },
            speaker: {
                name: 'Million Dollar Speaker',
                duration: '10 weeks',
                price: 10000,
                icon: '🎤'
            }
        };
    }

    // Get all enrollments
    getAllEnrollments() {
        return this.dataStore.getEnrollments();
    }

    // Get enrollment by ID
    getEnrollment(id) {
        return this.dataStore.getEnrollment(id);
    }

    // Get enrollments with learner details
    getEnrollmentsWithDetails() {
        const enrollments = this.getAllEnrollments();
        
        return enrollments.map(enrollment => {
            const learner = this.dataStore.getLearner(enrollment.learnerId);
            const program = this.PROGRAMS[enrollment.program];
            
            return {
                ...enrollment,
                learner: learner,
                learnerName: learner ? this.learnerManager.getFullName(learner) : 'Unknown',
                programName: program ? program.name : enrollment.program,
                programIcon: program ? program.icon : '📚'
            };
        });
    }

    // Create new enrollment
    createEnrollment(enrollmentData) {
        // Validate required fields
        const validation = this.validateEnrollment(enrollmentData);
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        const program = this.PROGRAMS[enrollmentData.program];
        
        return this.dataStore.createEnrollment({
            learnerId: enrollmentData.learnerId,
            program: enrollmentData.program,
            startDate: enrollmentData.startDate,
            status: enrollmentData.status || 'active',
            progress: enrollmentData.progress || 0,
            paymentStatus: enrollmentData.paymentStatus || 'pending',
            amount: program.price,
            notes: enrollmentData.notes || ''
        });
    }

    // Update enrollment
    updateEnrollment(id, updates) {
        const enrollment = this.dataStore.getEnrollment(id);
        if (!enrollment) {
            throw new Error('Enrollment not found');
        }

        return this.dataStore.updateEnrollment(id, updates);
    }

    // Delete enrollment
    deleteEnrollment(id) {
        const enrollment = this.dataStore.getEnrollment(id);
        if (!enrollment) {
            throw new Error('Enrollment not found');
        }

        return this.dataStore.deleteEnrollment(id);
    }

    // Search enrollments
    searchEnrollments(query, programFilter = '') {
        let enrollments = this.getEnrollmentsWithDetails();

        // Filter by program
        if (programFilter) {
            enrollments = enrollments.filter(e => e.program === programFilter);
        }

        // Search by learner name or program
        if (query) {
            const lowerQuery = query.toLowerCase();
            enrollments = enrollments.filter(e => {
                return e.learnerName.toLowerCase().includes(lowerQuery) ||
                       e.programName.toLowerCase().includes(lowerQuery);
            });
        }

        return enrollments;
    }

    // Validate enrollment data
    validateEnrollment(data) {
        if (!data.learnerId) {
            return { valid: false, error: 'Learner is required' };
        }

        const learner = this.dataStore.getLearner(data.learnerId);
        if (!learner) {
            return { valid: false, error: 'Invalid learner selected' };
        }

        if (!data.program || !this.PROGRAMS[data.program]) {
            return { valid: false, error: 'Valid program is required' };
        }

        if (!data.startDate) {
            return { valid: false, error: 'Start date is required' };
        }

        return { valid: true };
    }

    // Get program statistics
    getProgramStats() {
        const enrollments = this.getAllEnrollments();
        const stats = {
            leadership: 0,
            investor: 0,
            speaker: 0
        };

        enrollments.forEach(enrollment => {
            if (stats.hasOwnProperty(enrollment.program)) {
                stats[enrollment.program]++;
            }
        });

        return stats;
    }

    // Render enrollment form
    renderEnrollmentForm(enrollment = null) {
        const isEdit = enrollment !== null;
        const learners = this.learnerManager.getAllLearners();
        
        return `
            <form id="enrollmentForm" class="enrollment-form">
                <div class="form-group">
                    <label class="form-label">Learner *</label>
                    <select name="learnerId" class="form-select" required ${isEdit ? 'disabled' : ''}>
                        <option value="">Select a learner</option>
                        ${learners.map(learner => `
                            <option value="${learner.id}" ${isEdit && enrollment.learnerId === learner.id ? 'selected' : ''}>
                                ${this.learnerManager.getFullName(learner)} (${learner.email})
                            </option>
                        `).join('')}
                    </select>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Program *</label>
                        <select name="program" class="form-select" required>
                            ${Object.entries(this.PROGRAMS).map(([key, program]) => `
                                <option value="${key}" ${isEdit && enrollment.program === key ? 'selected' : ''}>
                                    ${program.icon} ${program.name} - $${program.price.toLocaleString()}
                                </option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Start Date *</label>
                        <input 
                            type="date" 
                            name="startDate" 
                            class="form-input" 
                            value="${isEdit ? enrollment.startDate : ''}"
                            required
                        />
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Status</label>
                        <select name="status" class="form-select">
                            <option value="active" ${isEdit && enrollment.status === 'active' ? 'selected' : ''}>Active</option>
                            <option value="completed" ${isEdit && enrollment.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="pending" ${isEdit && enrollment.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="cancelled" ${isEdit && enrollment.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Payment Status</label>
                        <select name="paymentStatus" class="form-select">
                            <option value="pending" ${isEdit && enrollment.paymentStatus === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="partial" ${isEdit && enrollment.paymentStatus === 'partial' ? 'selected' : ''}>Partial</option>
                            <option value="paid" ${isEdit && enrollment.paymentStatus === 'paid' ? 'selected' : ''}>Paid</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Progress (%)</label>
                    <input 
                        type="number" 
                        name="progress" 
                        class="form-input" 
                        min="0" 
                        max="100" 
                        value="${isEdit ? enrollment.progress : 0}"
                    />
                </div>
                
                <div class="form-group">
                    <label class="form-label">Notes</label>
                    <textarea 
                        name="notes" 
                        class="form-textarea"
                    >${isEdit && enrollment.notes ? enrollment.notes : ''}</textarea>
                </div>
                
                <input type="hidden" name="id" value="${isEdit ? enrollment.id : ''}">
            </form>
        `;
    }

    // Render enrollment table row
    renderEnrollmentRow(enrollment) {
        return `
            <tr data-enrollment-id="${enrollment.id}">
                <td>
                    <strong>${enrollment.learnerName}</strong><br>
                    <small style="color: var(--text-secondary);">${enrollment.learner ? enrollment.learner.email : ''}</small>
                </td>
                <td>
                    <span style="font-size: 1.2rem;">${enrollment.programIcon}</span>
                    ${enrollment.programName}
                </td>
                <td>${this.formatDate(enrollment.startDate)}</td>
                <td>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${enrollment.progress}%"></div>
                    </div>
                    <small style="color: var(--text-secondary);">${enrollment.progress}%</small>
                </td>
                <td>
                    <span class="status-badge status-${enrollment.paymentStatus}">
                        ${enrollment.paymentStatus}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="window.lmsApp.editEnrollment('${enrollment.id}')" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button class="action-btn delete" onclick="window.lmsApp.deleteEnrollment('${enrollment.id}')" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnrollmentManager;
}
