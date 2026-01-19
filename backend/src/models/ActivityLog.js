const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    action: {
        type: String,
        required: true,
    },
    details: {
        type: String,
    },
    module: {
        type: String, // e.g. 'Billing', 'Inventory'
    }
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
