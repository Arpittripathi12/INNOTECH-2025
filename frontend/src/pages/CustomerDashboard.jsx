import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { bookingAPI, reviewAPI } from '../services/api'

const CustomerDashboard = () => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [reviewModal, setReviewModal] = useState(null)
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' })
  const [activeTab, setActiveTab] = useState('overview')
  const [hoveredCard, setHoveredCard] = useState(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getUserBookings()
      setBookings(response.data)
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId) => {
    try {
      await bookingAPI.updateStatus(bookingId, 'cancelled')
      fetchBookings()
    } catch (error) {
      console.error('Error cancelling booking:', error)
    }
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    try {
      await reviewAPI.create({
        bookingId: reviewModal._id,
        workerId: reviewModal.workerId._id,
        ...reviewData
      })
      setReviewModal(null)
      setReviewData({ rating: 5, comment: '' })
      fetchBookings()
    } catch (error) {
      console.error('Error submitting review:', error)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: 'from-yellow-400 to-orange-500',
      accepted: 'from-blue-400 to-indigo-600',
      completed: 'from-green-400 to-emerald-600',
      cancelled: 'from-red-400 to-rose-600',
      declined: 'from-gray-400 to-slate-600'
    }
    return colors[status] || 'from-gray-400 to-slate-600'
  }

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      accepted: '✅',
      completed: '🎉',
      cancelled: '❌',
      declined: '⛔'
    }
    return icons[status] || '❓'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-32 h-32 border-4 border-blue-400/30 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl animate-bounce">🏠</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 20 + 15}s`
            }}
          >
            <div 
              className="bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-sm"
              style={{
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`
              }}
            ></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-pulse-text">
                Welcome Back, {user?.name}! 👋
              </h1>
              <p className="text-xl text-gray-300">Manage your bookings and discover amazing services</p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center text-6xl animate-bounce-slow border-4 border-white/20">
                🏠
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-2 bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20 mb-8">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'bookings', label: 'My Bookings', icon: '📋' },
              
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Total Bookings', value: bookings.length, icon: '📊', color: 'from-blue-500 to-cyan-500' },
                { title: 'Completed', value: bookings.filter(b => b.status === 'completed').length, icon: '✅', color: 'from-green-500 to-emerald-500' },
                { title: 'Pending', value: bookings.filter(b => b.status === 'pending').length, icon: '⏳', color: 'from-yellow-500 to-orange-500' },
                { title: 'Total Spent', value: `₹${bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + (b.totalAmount || 0), 0)}`, icon: '💰', color: 'from-purple-500 to-pink-500' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group cursor-pointer"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {stat.icon}
                    </div>
                    <div className={`text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300 ${hoveredCard === index ? 'animate-pulse' : ''}`}>
                      {stat.value}
                    </div>
                  </div>
                  <h3 className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">{stat.title}</h3>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <span className="text-4xl mr-3 animate-bounce"></span>
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Find Workers', desc: 'Discover skilled professionals', icon: '🔍', link: '/search', color: 'from-blue-500 to-indigo-600' },
                  { title: 'View Services', desc: 'Explore all available services', icon: '🛠️', link: '/services', color: 'from-purple-500 to-pink-600' },
                  { title: 'Contact Support', desc: 'Get help when you need it', icon: '💬', link: '#', color: 'from-green-500 to-teal-600' }
                ].map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group block"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${action.color} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {action.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{action.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{action.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="animate-fade-in">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <span className="text-4xl mr-3 animate-bounce">📋</span>
                My Bookings
              </h2>
              
              {bookings.length > 0 ? (
                <div className="space-y-6">
                  {bookings.map((booking, index) => (
                    <div
                      key={booking._id}
                      className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 group"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center text-2xl border-2 border-white/20">
                              👷
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                                {booking.workerId?.userId?.name || 'Worker'}
                              </h3>
                              <p className="text-blue-300 font-medium">{booking.workerId?.profession || 'Service'}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">📅</span>
                              <span>{booking.date} at {booking.startTime}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">⏱️</span>
                              <span>{booking.durationHours} hours</span>
                            </div>
                            <div className="flex items-center space-x-2 md:col-span-2">
                              <span className="text-lg">📍</span>
                              <span className="truncate">{booking.address}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end space-y-4">
                          <div className="flex items-center space-x-3">
                            <span className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getStatusColor(booking.status)} text-white shadow-lg flex items-center space-x-2`}>
                              <span>{getStatusIcon(booking.status)}</span>
                              <span className="capitalize">{booking.status}</span>
                            </span>
                          </div>
                          
                          <div className="text-2xl font-bold text-green-400">
                            ₹{booking.totalAmount}
                          </div>
                          
                          <div className="flex space-x-2">
                            {booking.status === 'pending' && (
                              <button
                                onClick={() => handleCancelBooking(booking._id)}
                                className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl hover:from-red-600 hover:to-rose-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                              >
                                Cancel
                              </button>
                            )}
                            
                            {booking.status === 'completed' && (
                              <button
                                onClick={() => setReviewModal(booking)}
                                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                              >
                                ⭐ Review
                              </button>
                            )}
                            
                            <a
                              href={`https://wa.me/${booking.workerId?.userId?.phone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-1"
                            >
                              <span>💬</span>
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-8xl mb-6 animate-bounce">📋</div>
                  <h3 className="text-2xl font-bold text-white mb-4">No bookings yet!</h3>
                  <p className="text-gray-400 mb-8">Start by finding skilled workers for your needs</p>
                  <Link
                    to="/search"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg inline-block"
                  >
                    Find Workers
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="animate-fade-in">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <span className="text-4xl mr-3 animate-bounce">🔍</span>
                Discover Services
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Construction', icon: '🧱', desc: 'Expert masons and builders', link: '/search?profession=construction' },
                  { title: 'Plumbing', icon: '🚰', desc: 'Professional plumbing services', link: '/search?profession=plumbing' },
                  { title: 'Electrical', icon: '⚡', desc: 'Certified electricians', link: '/search?profession=electrical' },
                  { title: 'Cleaning', icon: '🧹', desc: 'Home and office cleaning', link: '/search?profession=cleaning' },
                  { title: 'Gardening', icon: '🌱', desc: 'Garden maintenance experts', link: '/search?profession=gardening' },
                  { title: 'Painting', icon: '🎨', desc: 'Professional painters', link: '/search?profession=painting' }
                ].map((service, index) => (
                  <Link
                    key={index}
                    to={service.link}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group block"
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{service.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{service.desc}</p>
                  </Link>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <Link
                  to="/services"
                  className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg inline-block"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20 transform animate-scale-in">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4 animate-bounce">⭐</div>
              <h3 className="text-2xl font-bold text-white mb-2">Leave a Review</h3>
              <p className="text-gray-300">Share your experience with {reviewModal.workerId?.userId?.name}</p>
            </div>
            
            <form onSubmit={handleSubmitReview} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Rating</label>
                <div className="flex justify-center space-x-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewData({ ...reviewData, rating: star })}
                      className={`text-3xl transition-all duration-300 transform hover:scale-125 ${
                        star <= reviewData.rating ? 'text-yellow-400' : 'text-gray-500'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Comment</label>
                <textarea
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm resize-none"
                  placeholder="Share your experience..."
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setReviewModal(null)}
                  className="flex-1 bg-white/10 text-gray-300 py-3 rounded-xl font-semibold hover:bg-white/20 hover:text-white transform hover:scale-105 transition-all duration-300 border border-white/20"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerDashboard