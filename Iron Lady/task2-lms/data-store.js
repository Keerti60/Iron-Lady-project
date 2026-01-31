// Data Store - LocalStorage abstraction for Iron Lady LMS
class DataStore {
    constructor() {
        this.STORAGE_KEYS = {
            LEARNERS: 'ironLady_learners',
            ENROLLMENTS: 'ironLady_enrollments',
            PAYMENTS: 'ironLady_payments'
        };
        this.initializeData();
    }

    // Initialize with sample data if empty
    initializeData() {
        if (!this.getLearners().length) {
            this.seedSampleData();
        }
    }

    // Generic CRUD operations
    getAll(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Error reading ${key}:`, error);
            return [];
        }
    }

    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Error saving ${key}:`, error);
            return false;
        }
    }

    // Learners CRUD
    getLearners() {
        return this.getAll(this.STORAGE_KEYS.LEARNERS);
    }

    getLearner(id) {
        const learners = this.getLearners();
        return learners.find(l => l.id === id);
    }

    createLearner(learnerData) {
        const learners = this.getLearners();
        const newLearner = {
            id: this.generateId(),
            ...learnerData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        learners.push(newLearner);
        this.save(this.STORAGE_KEYS.LEARNERS, learners);
        return newLearner;
    }

    updateLearner(id, updates) {
        const learners = this.getLearners();
        const index = learners.findIndex(l => l.id === id);
        if (index !== -1) {
            learners[index] = {
                ...learners[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.save(this.STORAGE_KEYS.LEARNERS, learners);
            return learners[index];
        }
        return null;
    }

    deleteLearner(id) {
        const learners = this.getLearners();
        const filtered = learners.filter(l => l.id !== id);
        this.save(this.STORAGE_KEYS.LEARNERS, filtered);
        
        // Also delete related enrollments
        const enrollments = this.getEnrollments();
        const filteredEnrollments = enrollments.filter(e => e.learnerId !== id);
        this.save(this.STORAGE_KEYS.ENROLLMENTS, filteredEnrollments);
        
        return true;
    }

    // Enrollments CRUD
    getEnrollments() {
        return this.getAll(this.STORAGE_KEYS.ENROLLMENTS);
    }

    getEnrollment(id) {
        const enrollments = this.getEnrollments();
        return enrollments.find(e => e.id === id);
    }

    getEnrollmentsByLearner(learnerId) {
        const enrollments = this.getEnrollments();
        return enrollments.filter(e => e.learnerId === learnerId);
    }

    createEnrollment(enrollmentData) {
        const enrollments = this.getEnrollments();
        const newEnrollment = {
            id: this.generateId(),
            ...enrollmentData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        enrollments.push(newEnrollment);
        this.save(this.STORAGE_KEYS.ENROLLMENTS, enrollments);
        return newEnrollment;
    }

    updateEnrollment(id, updates) {
        const enrollments = this.getEnrollments();
        const index = enrollments.findIndex(e => e.id === id);
        if (index !== -1) {
            enrollments[index] = {
                ...enrollments[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.save(this.STORAGE_KEYS.ENROLLMENTS, enrollments);
            return enrollments[index];
        }
        return null;
    }

    deleteEnrollment(id) {
        const enrollments = this.getEnrollments();
        const filtered = enrollments.filter(e => e.id !== id);
        this.save(this.STORAGE_KEYS.ENROLLMENTS, filtered);
        return true;
    }

    // Payments CRUD
    getPayments() {
        return this.getAll(this.STORAGE_KEYS.PAYMENTS);
    }

    getPaymentsByEnrollment(enrollmentId) {
        const payments = this.getPayments();
        return payments.filter(p => p.enrollmentId === enrollmentId);
    }

    createPayment(paymentData) {
        const payments = this.getPayments();
        const newPayment = {
            id: this.generateId(),
            ...paymentData,
            createdAt: new Date().toISOString()
        };
        payments.push(newPayment);
        this.save(this.STORAGE_KEYS.PAYMENTS, payments);
        return newPayment;
    }

    // Utility functions
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Seed sample data
    seedSampleData() {
        const sampleLearners = [
            {
                id: this.generateId(),
                firstName: 'Sarah',
                lastName: 'Chen',
                email: 'sarah.chen@example.com',
                phone: '+1 (555) 123-4567',
                status: 'active',
                createdAt: '2026-01-15T10:00:00Z',
                updatedAt: '2026-01-15T10:00:00Z'
            },
            {
                id: this.generateId(),
                firstName: 'Maria',
                lastName: 'Rodriguez',
                email: 'maria.r@example.com',
                phone: '+1 (555) 234-5678',
                status: 'active',
                createdAt: '2026-01-18T14:30:00Z',
                updatedAt: '2026-01-18T14:30:00Z'
            },
            {
                id: this.generateId(),
                firstName: 'Jennifer',
                lastName: 'Williams',
                email: 'jen.williams@example.com',
                phone: '+1 (555) 345-6789',
                status: 'active',
                createdAt: '2026-01-20T09:15:00Z',
                updatedAt: '2026-01-20T09:15:00Z'
            }
        ];

        this.save(this.STORAGE_KEYS.LEARNERS, sampleLearners);

        const sampleEnrollments = [
            {
                id: this.generateId(),
                learnerId: sampleLearners[0].id,
                program: 'leadership',
                startDate: '2026-02-15',
                status: 'active',
                progress: 35,
                paymentStatus: 'paid',
                amount: 15000,
                createdAt: '2026-01-15T10:30:00Z',
                updatedAt: '2026-01-15T10:30:00Z'
            },
            {
                id: this.generateId(),
                learnerId: sampleLearners[1].id,
                program: 'investor',
                startDate: '2026-02-15',
                status: 'active',
                progress: 50,
                paymentStatus: 'partial',
                amount: 12000,
                createdAt: '2026-01-18T15:00:00Z',
                updatedAt: '2026-01-18T15:00:00Z'
            },
            {
                id: this.generateId(),
                learnerId: sampleLearners[2].id,
                program: 'speaker',
                startDate: '2026-02-15',
                status: 'active',
                progress: 20,
                paymentStatus: 'paid',
                amount: 10000,
                createdAt: '2026-01-20T09:30:00Z',
                updatedAt: '2026-01-20T09:30:00Z'
            }
        ];

        this.save(this.STORAGE_KEYS.ENROLLMENTS, sampleEnrollments);
    }

    // Clear all data
    clearAll() {
        Object.values(this.STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    }

    // Export data
    exportData() {
        return {
            learners: this.getLearners(),
            enrollments: this.getEnrollments(),
            payments: this.getPayments(),
            exportedAt: new Date().toISOString()
        };
    }

    // Import data
    importData(data) {
        if (data.learners) this.save(this.STORAGE_KEYS.LEARNERS, data.learners);
        if (data.enrollments) this.save(this.STORAGE_KEYS.ENROLLMENTS, data.enrollments);
        if (data.payments) this.save(this.STORAGE_KEYS.PAYMENTS, data.payments);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataStore;
}
