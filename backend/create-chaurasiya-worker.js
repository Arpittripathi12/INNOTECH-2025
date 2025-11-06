const mongoose = require('mongoose');
const User = require('./models/User');
const Worker = require('./models/Worker');
require('dotenv').config();

const createChaurasiyaWorker = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rural-workers');
    
    const user = await User.findOne({ name: 'Chaurasiya' });
    if (!user) {
      console.log('User not found');
      return;
    }
    
    const workerData = {
      userId: user._id,
      profession: 'Plumber',
      skills: ['Pipe Repair', 'Installation'],
      experienceYears: 3,
      pricePerHour: 300,
      pricePerDay: 2000,
      location: {
        type: 'Point',
        coordinates: [77.2090, 28.6139],
        address: 'Delhi, India'
      },
      serviceRadiusKm: 25,
      availability: ['Monday', 'Tuesday', 'Wednesday'],
      verified: false
    };
    
    const worker = new Worker(workerData);
    await worker.save();
    
    console.log('Worker profile created successfully:', worker._id);
    
  } catch (error) {
    console.error('Error creating worker:', error);
  } finally {
    mongoose.connection.close();
  }
};

createChaurasiyaWorker();