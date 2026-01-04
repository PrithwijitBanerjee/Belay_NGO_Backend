const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const donationReceiptSchema = new Schema({
    receiptNo: {
        type: String,
        unique: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    paymentId: {
        type: Schema.Types.ObjectId,
        ref: 'UserPayment',
        required: true
    },
    campaignId: {
        type: Schema.Types.ObjectId,
        ref: 'Campaign',
        required: true
    },
    campaignName: {
        type: String,
        required: true
    },
    donorInfo: {
        fullName: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        pan: {
            type: String,
            default: ''
        },
        aadhaar: {
            type: String,
            default: ''
        },
        address: {
            type: String,
            default: ''
        }
    },
    amount: {
        type: Number,
        required: true
    },
    paymentMethod: {
        type: String,
        default: 'Razorpay'
    },
    razorpayOrderId: {
        type: String,
        required: true
    },
    razorpayPaymentId: {
        type: String,
        required: true
    },
    financialYear: {
        type: String
    },
    status: {
        type: String,
        enum: ['issued', 'downloaded', 'emailed'],
        default: 'issued'
    },
    isDownloaded: {
        type: Boolean,
        default: false
    },
    downloadedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

// Auto-increment receipt number
donationReceiptSchema.pre('save', async function(next) {
    if (this.isNew && !this.receiptNo) {
        try {
            // Get current financial year
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear();
            const currentMonth = currentDate.getMonth() + 1; // 0-indexed
            
            let financialYear;
            if (currentMonth >= 4) { // April to March
                financialYear = `${currentYear}-${currentYear + 1}`;
            } else {
                financialYear = `${currentYear - 1}-${currentYear}`;
            }
            
            this.financialYear = financialYear;
            
            // Find the last receipt for this financial year
            const lastReceipt = await this.constructor
                .findOne({ financialYear })
                .sort({ createdAt: -1 })
                .select('receiptNo');
            
            let nextNumber = 1;
            if (lastReceipt && lastReceipt.receiptNo) {
                // Extract number from receiptNo (e.g., "MDR/2024-2025/0001" -> 1)
                const parts = lastReceipt.receiptNo.split('/');
                if (parts.length === 3) {
                    nextNumber = parseInt(parts[2]) + 1;
                }
            }
            
            // Generate receipt number: MDR/2024-2025/0001
            this.receiptNo = `MDR/${financialYear}/${String(nextNumber).padStart(4, '0')}`;
            
            next();
        } catch (error) {
            next(error);
        }
    } else {
        next();
    }
});

module.exports = mongoose.model('DonationReceipt', donationReceiptSchema);
