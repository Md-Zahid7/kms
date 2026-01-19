const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const adminExists = await User.findOne({ email: 'admin@kms.com' });
        if (adminExists) {
            console.log('Admin user already exists');
            // Reset password to ensure we know it
            adminExists.password = 'admin123';
            await adminExists.save();
            console.log('Admin password reset to: admin123');
        } else {
            const user = await User.create({
                name: 'Admin User',
                email: 'admin@kms.com',
                password: 'admin123',
                role: 'admin'
            });
            console.log('Admin user created');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

seedAdmin();
