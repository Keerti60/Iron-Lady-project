// Learner Manager - CRUD operations for learners
class LearnerManager {
    constructor(dataStore) {
        this.dataStore = dataStore;
    }

    // Get all learners
    getAllLearners() {
        return this.dataStore.getLearners();
    }

    // Get learner by ID
    getLearner(id) {
        return this.dataStore.getLearner(id);
    }

    // Create new learner
    createLearner(learnerData) {
        // Validate required fields
        const validation = this.validateLearner(learnerData);
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        return this.dataStore.createLearner({
            firstName: learnerData.firstName,
            lastName: learnerData.lastName,
            email: learnerData.email,
            phone: learnerData.phone || '',
            status: learnerData.status || 'active',
            notes: learnerData.notes || ''
        });
    }

    // Update learner
    updateLearner(id, updates) {
        const learner = this.dataStore.getLearner(id);
        if (!learner) {
            throw new Error('Learner not found');
        }

        // Validate updates
        const validation = this.validateLearner({ ...learner, ...updates });
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        return this.dataStore.updateLearner(id, updates);
    }

    // Delete learner
    deleteLearner(id) {
        const learner = this.dataStore.getLearner(id);
        if (!learner) {
            throw new Error('Learner not found');
        }

        // Check if learner has active enrollments
        const enrollments = this.dataStore.getEnrollmentsByLearner(id);
        const activeEnrollments = enrollments.filter(e => e.status === 'active');
        
        if (activeEnrollments.length > 0) {
            throw new Error('Cannot delete learner with active enrollments');
        }

        return this.dataStore.deleteLearner(id);
    }

    // Search learners
    searchLearners(query) {
        const learners = this.getAllLearners();
        const lowerQuery = query.toLowerCase();

        return learners.filter(learner => {
            const fullName = `${learner.firstName} ${learner.lastName}`.toLowerCase();
            const email = learner.email.toLowerCase();
            return fullName.includes(lowerQuery) || email.includes(lowerQuery);
        });
    }

    // Get learner with enrollment count
    getLearnersWithStats() {
        const learners = this.getAllLearners();
        const enrollments = this.dataStore.getEnrollments();

        return learners.map(learner => {
            const learnerEnrollments = enrollments.filter(e => e.learnerId === learner.id);
            const activeEnrollments = learnerEnrollments.filter(e => e.status === 'active');

            return {
                ...learner,
                totalEnrollments: learnerEnrollments.length,
                activeEnrollments: activeEnrollments.length
            };
        });
    }

    // Validate learner data
    validateLearner(data) {
        if (!data.firstName || data.firstName.trim() === '') {
            return { valid: false, error: 'First name is required' };
        }

        if (!data.lastName || data.lastName.trim() === '') {
            return { valid: false, error: 'Last name is required' };
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            return { valid: false, error: 'Valid email is required' };
        }

        // Check for duplicate email (excluding current learner if updating)
        const learners = this.getAllLearners();
        const duplicate = learners.find(l => 
            l.email.toLowerCase() === data.email.toLowerCase() && 
            l.id !== data.id
        );

        if (duplicate) {
            return { valid: false, error: 'Email already exists' };
        }

        return { valid: true };
    }

    // Email validation
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Get learner full name
    getFullName(learner) {
        return `${learner.firstName} ${learner.lastName}`;
    }

    // Render learner form
    renderLearnerForm(learner = null) {
        const isEdit = learner !== null;
        
        return `
            <form id="learnerForm" class="learner-form">
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">First Name *</label>
                        <input 
                            type="text" 
                            name="firstName" 
                            class="form-input" 
                            value="${isEdit ? learner.firstName : ''}"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Last Name *</label>
                        <input 
                            type="text" 
                            name="lastName" 
                            class="form-input" 
                            value="${isEdit ? learner.lastName : ''}"
                            required
                        />
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Email *</label>
                        <input 
                            type="email" 
                            name="email" 
                            class="form-input" 
                            value="${isEdit ? learner.email : ''}"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Phone</label>
                        <input 
                            type="tel" 
                            name="phone" 
                            class="form-input" 
                            value="${isEdit ? learner.phone : ''}"
                        />
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select name="status" class="form-select">
                        <option value="active" ${isEdit && learner.status === 'active' ? 'selected' : ''}>Active</option>
                        <option value="inactive" ${isEdit && learner.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Notes</label>
                    <textarea 
                        name="notes" 
                        class="form-textarea"
                    >${isEdit && learner.notes ? learner.notes : ''}</textarea>
                </div>
                
                <input type="hidden" name="id" value="${isEdit ? learner.id : ''}">
            </form>
        `;
    }

    // Render learner table row
    renderLearnerRow(learner, stats) {
        return `
            <tr data-learner-id="${learner.id}">
                <td>
                    <strong>${this.getFullName(learner)}</strong>
                </td>
                <td>${learner.email}</td>
                <td>${learner.phone || '-'}</td>
                <td>${stats.totalEnrollments} (${stats.activeEnrollments} active)</td>
                <td>
                    <span class="status-badge status-${learner.status}">
                        ${learner.status}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit" onclick="window.lmsApp.editLearner('${learner.id}')" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button class="action-btn delete" onclick="window.lmsApp.deleteLearner('${learner.id}')" title="Delete">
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
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LearnerManager;
}
