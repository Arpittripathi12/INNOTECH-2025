const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rural-workers');
    
    const adminExists = await User.findOne({ email: 'admin@innotech.com' });
    if (adminExists) {
      console.log('Admin user already exists');
      return;
    }

    const admin = new User({
      name: 'Admin',
      email: 'admin@innotech.com',
      password: 'admin123',
      phone: '9999999999',
      role: 'admin',
      verified: true
    });

    await admin.save();
    console.log('Admin user created successfully!');
    console.log('Email: admin@innotech.com');
    console.log('Password: admin123');
    
  } catch (error) {
    console.error('Error creating admin:', error);
  } finally {
    mongoose.connection.close();
  }
};

createAdmin();