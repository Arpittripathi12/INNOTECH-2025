const mongoose = require('mongoose');
const User = require('./models/User');
const Worker = require('./models/Worker');
require('dotenv').config();

const testSearch = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rural-workers');
    
    // Test search for verified workers
    const verifiedWorkers = await Worker.find({ verified: true }).populate('userId', 'name phone');
    console.log('Total verified workers:', verifiedWorkers.length);
    
    // Check if Chaurasiya is in the results
    const chaurasiya = verifiedWorkers.find(w => w.userId?.name === 'Chaurasiya');
    console.log('Chaurasiya found in search:', !!chaurasiya);
    
    if (chaurasiya) {
      console.log('Chaurasiya details:', {
        name: chaurasiya.userId.name,
        profession: chaurasiya.profession,
        verified: chaurasiya.verified
      });
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
};

testSearch();