const mongoose = require('mongoose');
const User = require('./models/User');
const Worker = require('./models/Worker');
require('dotenv').config();

const checkChaurasiya = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rural-workers');
    
    // Check for user named Chaurasiya
    const user = await User.findOne({ name: { $regex: 'chaurasiya', $options: 'i' } });
    console.log('User found:', user);
    
    if (user) {
      // Check for worker profile
      const worker = await Worker.findOne({ userId: user._id });
      console.log('Worker profile found:', worker);
    } else {
      console.log('No user named Chaurasiya found');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkChaurasiya();