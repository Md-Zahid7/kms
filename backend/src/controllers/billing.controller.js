const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

// @desc    Create new order (Generate Bill)
// @route   POST /api/billing
// @access  Private (Staff/Admin)
const createOrder = async (req, res) => {
    const { customerId, items, tax, discount, paymentMethod } = req.body;

    try {
        if (items && items.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }

        let subTotal = 0;
        const processedItems = [];

        // Verify stock and calculate totals
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({ message: `Product not found: ${item.product}` });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }

            // Decrement stock
            product.stock -= item.quantity;
            await product.save();

            const itemTotal = product.price * item.quantity;
            subTotal += itemTotal;

            processedItems.push({
                product: product._id,
                name: product.name,
                quantity: item.quantity,
                price: product.price,
                total: itemTotal,
            });
        }

        const calculatedTax = tax || 0;
        const calculatedDiscount = discount || 0;
        const grandTotal = subTotal + calculatedTax - calculatedDiscount;

        const order = new Order({
            customer: customerId || null,
            items: processedItems,
            subTotal,
            tax: calculatedTax,
            discount: calculatedDiscount,
            grandTotal,
            paymentMethod,
            createdBy: req.user._id,
        });

        const createdOrder = await order.save();

        // If credit (Udhar), update customer balance
        if (paymentMethod === 'Credit' && customerId) {
            const customer = await Customer.findById(customerId);
            if (customer) {
                customer.creditBalance += grandTotal;
                customer.purchaseHistory.push({
                    orderId: createdOrder._id,
                    amount: grandTotal,
                    date: Date.now()
                });
                await customer.save();
            }
        } else if (customerId) {
            // Track purchase history even for cash
            const customer = await Customer.findById(customerId);
            if (customer) {
                customer.purchaseHistory.push({
                    orderId: createdOrder._id,
                    amount: grandTotal,
                    date: Date.now()
                });
                await customer.save();
            }
        }

        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders
// @route   GET /api/billing
// @access  Private
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('customer', 'name').populate('createdBy', 'name').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Dashboard Stats
// @route   GET /api/billing/stats
// @access  Private (Admin)
const getStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();

        // Calculate total sales
        const orders = await Order.find({});
        const totalSales = orders.reduce((acc, order) => acc + order.grandTotal, 0);

        // Calculate today's sales
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const todaysOrders = await Order.find({ createdAt: { $gte: startOfDay } });
        const todaySales = todaysOrders.reduce((acc, order) => acc + order.grandTotal, 0);

        res.json({
            totalOrders,
            totalSales,
            todaySales
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createOrder, getOrders, getStats };
