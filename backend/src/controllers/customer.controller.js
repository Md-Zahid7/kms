const Customer = require('../models/Customer');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({}).sort({ updatedAt: -1 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new customer
// @route   POST /api/customers
// @access  Private
const createCustomer = async (req, res) => {
    try {
        const { name, phone, email, address } = req.body;

        const customerExists = await Customer.findOne({ phone });
        if (customerExists) {
            return res.status(400).json({ message: 'Customer with this phone already exists' });
        }

        const customer = await Customer.create({
            name,
            phone,
            email,
            address,
        });
        res.status(201).json(customer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update customer (including manual credit adjustment if needed)
// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (customer) {
            customer.name = req.body.name || customer.name;
            customer.phone = req.body.phone || customer.phone;
            customer.email = req.body.email || customer.email;
            customer.address = req.body.address || customer.address;

            if (req.body.creditBalance !== undefined) {
                // Only admin should ideally manually edit credit, but we'll leave it open for staff flexibility
                customer.creditBalance = req.body.creditBalance;
            }

            await customer.save();
            res.json(customer);
        } else {
            res.status(404).json({ message: 'Customer not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCustomers, createCustomer, updateCustomer };
