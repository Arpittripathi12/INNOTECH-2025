const express = require('express');
const Worker = require('../models/Worker');
const { auth, workerAuth } = require('../middleware/auth');
const router = express.Router();

// Create worker profile
router.post('/', auth, async (req, res) => {
  try {
    console.log('Creating worker profile for user:', req.user._id);
    console.log('Worker data:', req.body);
    
    const workerData = { ...req.body, userId: req.user._id };
    const worker = new Worker(workerData);
    await worker.save();
    
    console.log('Worker profile created:', worker._id);
    res.status(201).json(worker);
  } catch (error) {
    console.error('Worker creation error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single worker
router.get('/:id', async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id).populate('userId', 'name email phone');
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }
    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update worker profile
router.put('/:id', auth, workerAuth, async (req, res) => {
  try {
    const worker = await Worker.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }
    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search workers
router.get('/', async (req, res) => {
  try {
    const { profession, minPrice, maxPrice, minRating, lat, lng, radiusKm, sort, limit, verified } = req.query;
    
    let query = {};
    
    // Default to verified workers unless specified
    if (verified !== undefined) {
      query.verified = verified === 'true';
    } else {
      query.verified = true;
    }
    
    if (profession) query.profession = profession;
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }
    if (minRating) query.rating = { $gte: Number(minRating) };
    
    if (lat && lng && radiusKm) {
      query.location = {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: Number(radiusKm) * 1000
        }
      };
    }

    let workersQuery = Worker.find(query).populate('userId', 'name phone');
    
    if (limit) {
      workersQuery = workersQuery.limit(Number(limit));
    }
    
    let workers = await workersQuery;
    
    if (sort === 'rating') {
      workers = workers.sort((a, b) => b.rating - a.rating);
    }

    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;