const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  profession: { type: String, required: true },
  skills: [String],
  experienceYears: { type: Number, required: true },
  pricePerHour: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: [Number], // [longitude, latitude]
    address: String
  },
  serviceRadiusKm: { type: Number, default: 25 },
  photos: [String],
  idDocs: [String],
  rating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  trustScore: { type: Number, default: 0 },
  availability: [String],
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

workerSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Worker', workerSchema);