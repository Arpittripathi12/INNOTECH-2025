const express = require('express');
const Review = require('../models/Review');
const Worker = require('../models/Worker');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Add review
router.post('/', auth, async (req, res) => {
  try {
    const reviewData = { ...req.body, customerId: req.user._id };
    const review = new Review(reviewData);
    await review.save();

    // Update worker rating
    const reviews = await Review.find({ workerId: req.body.workerId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Worker.findByIdAndUpdate(req.body.workerId, {
      rating: avgRating,
      reviewsCount: reviews.length
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get worker reviews
router.get('/worker/:workerId', async (req, res) => {
  try {
    const reviews = await Review.find({ workerId: req.params.workerId })
      .populate('customerId', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;