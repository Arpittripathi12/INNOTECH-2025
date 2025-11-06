const mongoose = require('mongoose');
const User = require('./models/User');
const Worker = require('./models/Worker');
require('dotenv').config();

const insertDummyData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rural-workers');
    
    // Clear existing data except admin
    await User.deleteMany({ role: { $ne: 'admin' } });
    await Worker.deleteMany({});

    const indianNames = ['Rajesh Kumar', 'Priya Sharma', 'Amit Singh', 'Sunita Devi', 'Vikash Yadav', 'Pooja Gupta', 'Ravi Verma', 'Kavita Joshi', 'Suresh Patel', 'Meera Agarwal', 'Deepak Tiwari', 'Anita Rani', 'Manoj Pandey', 'Sita Kumari', 'Ashok Mishra', 'Rekha Devi', 'Santosh Yadav', 'Geeta Sharma', 'Ramesh Gupta', 'Kiran Patel'];
    const cities = [
      { name: 'Delhi', coords: [77.2090, 28.6139] },
      { name: 'Gurgaon', coords: [77.0266, 28.4595] },
      { name: 'Lucknow', coords: [80.9462, 26.8467] },
      { name: 'Allahabad', coords: [81.8463, 25.4358] },
      { name: 'Pune', coords: [73.8567, 18.5204] },
      { name: 'Mumbai', coords: [72.8777, 19.0760] },
      { name: 'Bangalore', coords: [77.5946, 12.9716] },
      { name: 'Kolkata', coords: [88.3639, 22.5726] },
      { name: 'Chennai', coords: [80.2707, 13.0827] },
      { name: 'Hyderabad', coords: [78.4867, 17.3850] },
      { name: 'Jaipur', coords: [75.7873, 26.9124] },
      { name: 'Ahmedabad', coords: [72.5714, 23.0225] }
    ];
    const professions = [
      { name: 'Plumber', skills: ['Pipe Repair', 'Installation', 'Maintenance'], hourly: 300, daily: 2000 },
      { name: 'Electrician', skills: ['Wiring', 'Repair', 'Installation'], hourly: 400, daily: 2500 },
      { name: 'Carpenter', skills: ['Furniture Making', 'Repair', 'Installation'], hourly: 250, daily: 1800 },
      { name: 'Painter', skills: ['Wall Painting', 'Interior Design', 'Exterior Painting'], hourly: 200, daily: 1500 },
      { name: 'Mason', skills: ['Bricklaying', 'Plastering', 'Construction'], hourly: 350, daily: 2200 }
    ];

    const users = [];
    const workers = [];
    let phoneCounter = 9000000000;

    // Create 100+ workers (8-9 from each city)
    cities.forEach((city, cityIndex) => {
      const workersPerCity = cityIndex < 6 ? 9 : 8; // First 6 cities get 9, rest get 8
      for (let i = 0; i < workersPerCity; i++) {
        const nameIndex = (cityIndex * workersPerCity + i) % indianNames.length;
        const profIndex = i % professions.length;
        const name = indianNames[nameIndex] + ` ${cityIndex}${i}`;
        const email = name.toLowerCase().replace(/\s+/g, '') + '@example.com';
        
        const user = {
          name,
          email,
          password: 'password123',
          phone: (phoneCounter++).toString(),
          role: 'worker'
        };
        users.push(user);
      }
    });

    // Add 4 customers
    for (let i = 0; i < 4; i++) {
      users.push({
        name: `Customer ${indianNames[i]}`,
        email: `customer${i}@example.com`,
        password: 'password123',
        phone: (phoneCounter++).toString(),
        role: 'customer'
      });
    }

    const createdUsers = await User.insertMany(users);
    console.log('Users created:', createdUsers.length);

    // Create worker profiles
    const workerUsers = createdUsers.filter(user => user.role === 'worker');
    
    workerUsers.forEach((user, index) => {
      const cityIndex = Math.floor(index / 8.5); // Adjusted for varying workers per city
      const profIndex = index % professions.length;
      const city = cities[Math.min(cityIndex, cities.length - 1)];
      const profession = professions[profIndex];
      
      workers.push({
        userId: user._id,
        profession: profession.name,
        experienceYears: Math.floor(Math.random() * 10) + 1,
        skills: profession.skills,
        pricePerHour: profession.hourly + Math.floor(Math.random() * 100),
        pricePerDay: profession.daily + Math.floor(Math.random() * 500),
        serviceRadiusKm: Math.floor(Math.random() * 20) + 10,
        location: { 
          address: `${city.name}, India`, 
          coordinates: city.coords 
        },
        verified: Math.random() > 0.5
      });
    });

    await Worker.insertMany(workers);
    console.log('Workers created:', workers.length);
    console.log('Dummy data inserted successfully!');
    
  } catch (error) {
    console.error('Error inserting dummy data:', error);
  } finally {
    mongoose.connection.close();
  }
};

insertDummyData();