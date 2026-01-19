const User = require('../models/User');
const ActivityLog = require('../models/ActivityLog');

// @desc    Get all staff members
// @route   GET /api/staff
// @access  Private (Admin)
const getStaff = async (req, res) => {
    try {
        const staff = await User.find({ role: 'staff' }).select('-password');
        res.json(staff);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Activity Logs
// @route   GET /api/staff/logs
// @access  Private (Admin)
const getLogs = async (req, res) => {
    try {
        const logs = await ActivityLog.find({}).populate('user', 'name email').sort({ createdAt: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Log an activity (Internal Utility, can be exposed if needed)
// @access  Internal
const logActivity = async (userId, action, moduleName, details) => {
    try {
        await ActivityLog.create({
            user: userId,
            action,
            module: moduleName,
            details
        });
    } catch (error) {
        console.error('Logging failed:', error);
    }
};

module.exports = { getStaff, getLogs, logActivity };
