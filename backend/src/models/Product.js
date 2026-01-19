const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    costSafePrice: {
        type: Number, // Buying price
        min: 0,
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
    unit: {
        type: String, // e.g., kg, pcs, ltr
        required: true,
    },
    lowStockThreshold: {
        type: Number,
        default: 5,
    },
    barcode: {
        type: String, // For scanning
        unique: true,
        sparse: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
