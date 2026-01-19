const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    phone: {
        type: String,
        unique: true,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        trim: true,
    },
    address: {
        type: String,
    },
    creditBalance: {
        type: Number,
        default: 0, // Positive value means customer owes money
    },
    purchaseHistory: [{
        orderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order',
        },
        date: {
            type: Date,
            default: Date.now,
        },
        amount: Number,
    }]
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
