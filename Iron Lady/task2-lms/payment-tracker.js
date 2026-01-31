// Payment Tracker - Payment management for enrollments
class PaymentTracker {
    constructor(dataStore) {
        this.dataStore = dataStore;
    }

    // Get all payments
    getAllPayments() {
        return this.dataStore.getPayments();
    }

    // Get payments for enrollment
    getPaymentsByEnrollment(enrollmentId) {
        return this.dataStore.getPaymentsByEnrollment(enrollmentId);
    }

    // Create payment
    createPayment(paymentData) {
        return this.dataStore.createPayment({
            enrollmentId: paymentData.enrollmentId,
            amount: paymentData.amount,
            method: paymentData.method || 'credit_card',
            status: paymentData.status || 'completed',
            notes: paymentData.notes || ''
        });
    }

    // Calculate payment summary for enrollment
    getPaymentSummary(enrollmentId) {
        const enrollment = this.dataStore.getEnrollment(enrollmentId);
        if (!enrollment) return null;

        const payments = this.getPaymentsByEnrollment(enrollmentId);
        const totalPaid = payments.reduce((sum, payment) => {
            return payment.status === 'completed' ? sum + payment.amount : sum;
        }, 0);

        const balance = enrollment.amount - totalPaid;
        const percentPaid = (totalPaid / enrollment.amount) * 100;

        return {
            totalAmount: enrollment.amount,
            totalPaid: totalPaid,
            balance: balance,
            percentPaid: Math.round(percentPaid),
            payments: payments
        };
    }

    // Update enrollment payment status based on payments
    updateEnrollmentPaymentStatus(enrollmentId) {
        const summary = this.getPaymentSummary(enrollmentId);
        if (!summary) return;

        let paymentStatus = 'pending';
        if (summary.balance <= 0) {
            paymentStatus = 'paid';
        } else if (summary.totalPaid > 0) {
            paymentStatus = 'partial';
        }

        this.dataStore.updateEnrollment(enrollmentId, { paymentStatus });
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
    module.exports = PaymentTracker;
}
