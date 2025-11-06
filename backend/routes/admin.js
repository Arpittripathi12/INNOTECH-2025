const express = require('express');
const Worker = require('../models/Worker');
const User = require('../models/User');
const Booking = require('../models/Booking');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

// Get pending workers
router.get('/pending', auth, adminAuth, async (req, res) => {
  try {
    const workers = await Worker.find({ verified: false }).populate('userId', 'name email phone');
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Verify worker
router.post('/verify', auth, adminAuth, async (req, res) => {
  try {
    const { workerId, approved } = req.body;
    await Worker.findByIdAndUpdate(workerId, { verified: approved });
    res.json({ message: approved ? 'Worker approved' : 'Worker rejected' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get analytics
router.get('/analytics', auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalWorkers = await Worker.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const pendingWorkers = await Worker.countDocuments({ verified: false });
    const verifiedWorkers = await Worker.countDocuments({ verified: true });
    const activeBookings = await Booking.countDocuments({ status: 'active' });
    const completedBookings = await Booking.countDocuments({ status: 'completed' });

    // Get monthly growth data
    const currentMonth = new Date();
    const lastMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    
    const newUsersThisMonth = await User.countDocuments({ 
      createdAt: { $gte: lastMonth } 
    });
    const newWorkersThisMonth = await Worker.countDocuments({ 
      createdAt: { $gte: lastMonth } 
    });
    const newBookingsThisMonth = await Booking.countDocuments({ 
      createdAt: { $gte: lastMonth } 
    });

    res.json({
      totalUsers,
      totalWorkers,
      totalBookings,
      pendingWorkers,
      verifiedWorkers,
      activeBookings,
      completedBookings,
      growth: {
        users: newUsersThisMonth,
        workers: newWorkersThisMonth,
        bookings: newBookingsThisMonth
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users
router.get('/users', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all workers with pagination
router.get('/workers', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', verified = '' } = req.query;
    const query = {};
    
    if (search) {
      query.$or = [
        { profession: { $regex: search, $options: 'i' } },
        { 'skills': { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    if (verified !== '') {
      query.verified = verified === 'true';
    }

    const workers = await Worker.find(query)
      .populate('userId', 'name email phone')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
      
    const total = await Worker.countDocuments(query);
    
    res.json({
      workers,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all bookings with pagination
router.get('/bookings', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status = '' } = req.query;
    const query = {};
    
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate('customerId', 'name email')
      .populate('workerId', 'profession')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
      
    const total = await Booking.countDocuments(query);
    
    res.json({
      bookings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get recent activities
router.get('/activities', auth, adminAuth, async (req, res) => {
  try {
    const activities = [];
    
    // Get recent users
    const recentUsers = await User.find()
      .select('name createdAt role')
      .sort({ createdAt: -1 })
      .limit(5);
    
    recentUsers.forEach(user => {
      activities.push({
        id: user._id,
        action: `New ${user.role} registration`,
        user: user.name,
        time: getTimeAgo(user.createdAt),
        type: 'info'
      });
    });
    
    // Get recent bookings
    const recentBookings = await Booking.find()
      .populate('customerId', 'name')
      .sort({ createdAt: -1 })
      .limit(5);
    
    recentBookings.forEach(booking => {
      activities.push({
        id: booking._id,
        action: `Booking ${booking.status}`,
        user: booking.customerId?.name || 'Unknown',
        time: getTimeAgo(booking.createdAt),
        type: booking.status === 'completed' ? 'success' : 'info'
      });
    });
    
    // Sort by time and limit
    activities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(activities.slice(0, 10));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user details
router.get('/users/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Get additional data if user is a worker
    let workerData = null;
    if (user.role === 'worker') {
      workerData = await Worker.findOne({ userId: user._id });
    }
    
    res.json({ user, workerData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user status
router.put('/users/:id/status', auth, adminAuth, async (req, res) => {
  try {
    const { verified, active } = req.body;
    const updateData = {};
    
    if (typeof verified !== 'undefined') updateData.verified = verified;
    if (typeof active !== 'undefined') updateData.active = active;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User status updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete user
router.delete('/users/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Prevent admin from deleting themselves or other admins
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin users' });
    }
    
    // Delete associated worker profile if exists
    if (user.role === 'worker') {
      await Worker.findOneAndDelete({ userId: req.params.id });
    }
    
    // Delete associated bookings
    await Booking.deleteMany({ 
      $or: [{ customerId: req.params.id }, { workerId: req.params.id }] 
    });
    
    await User.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get system statistics
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const stats = {
      users: {
        total: await User.countDocuments(),
        customers: await User.countDocuments({ role: 'customer' }),
        workers: await User.countDocuments({ role: 'worker' }),
        admins: await User.countDocuments({ role: 'admin' })
      },
      workers: {
        total: await Worker.countDocuments(),
        verified: await Worker.countDocuments({ verified: true }),
        pending: await Worker.countDocuments({ verified: false })
      },
      bookings: {
        total: await Booking.countDocuments(),
        active: await Booking.countDocuments({ status: 'active' }),
        completed: await Booking.countDocuments({ status: 'completed' }),
        cancelled: await Booking.countDocuments({ status: 'cancelled' })
      }
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Helper function to calculate time ago
function getTimeAgo(date) {
  const now = new Date();
  const diffInMs = now - new Date(date);
  const diffInMins = Math.floor(diffInMs / (1000 * 60));
  
  if (diffInMins < 1) return 'Just now';
  if (diffInMins < 60) return `${diffInMins} mins ago`;
  
  const diffInHours = Math.floor(diffInMins / 60);
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} days ago`;
}

module.exports = router;