import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { bookingAPI, workerAPI } from '../services/api'
import WorkerProfile from '../components/WorkerProfile'

const WorkerDashboard = () => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [workerProfile, setWorkerProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [hoveredCard, setHoveredCard] = useState(null)
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [bookingsResponse] = await Promise.all([
        bookingAPI.getUserBookings()
      ])
      setBookings(bookingsResponse.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookingAction = async (bookingId, status) => {
    try {
      await bookingAPI.updateStatus(bookingId, status)
      setNotification({
        type: 'success',
        message: `Booking ${status} successfully!`,
        icon: status === 'accepted' ? '✅' : status === 'completed' ? '🎉' : '❌'
      })
      setTimeout(() => setNotification(null), 3000)
      fetchData()
    } catch (error) {
      console.error('Error updating booking:', error)
      setNotification({
        type: 'error',
        message: 'Failed to update booking',
        icon: '❌'
      })
      setTimeout(() => setNotification(null), 3000)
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

  const totalEarnings = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0)

  const todayBookings = bookings.filter(b => {
    const today = new Date().toISOString().split('T')[0]
    return b.date === today
  })

  const pendingBookings = bookings.filter(b => b.status === 'pending')
  const completedBookings = bookings.filter(b => b.status === 'completed')
  const acceptedBookings = bookings.filter(b => b.status === 'accepted')

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-32 h-32 border-4 border-blue-400/30 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl animate-bounce">🔧</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        {[...Array(25)].map((_, i) => (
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

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-up">
          <div className={`bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 flex items-center space-x-3 ${
            notification.type === 'success' ? 'border-green-400/50' : 'border-red-400/50'
          }`}>
            <span className="text-2xl">{notification.icon}</span>
            <span className="text-white font-medium">{notification.message}</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-pulse-text">
                Worker Dashboard 🔧
              </h1>
              <p className="text-xl text-gray-300">Welcome back, {user?.name}! Manage your bookings and grow your business</p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center text-6xl animate-bounce-slow border-4 border-white/20">
                👷‍♂️
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-2 bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20 mb-8">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'bookings', label: 'Bookings', icon: '📋' },
              { id: 'earnings', label: 'Earnings', icon: '💰' },
              { id: 'profile', label: 'Profile', icon: '👤' }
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
                { title: 'Total Bookings', value: bookings.length, icon: '📊', color: 'from-blue-500 to-cyan-500', trend: '+12%' },
                { title: 'Pending Requests', value: pendingBookings.length, icon: '⏳', color: 'from-yellow-500 to-orange-500', trend: `${pendingBookings.length > 0 ? 'New!' : 'None'}` },
                { title: 'Completed Jobs', value: completedBookings.length, icon: '✅', color: 'from-green-500 to-emerald-500', trend: '+8%' },
                { title: 'Total Earnings', value: `₹${totalEarnings}`, icon: '💰', color: 'from-purple-500 to-pink-500', trend: '+15%' }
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
                    <div className="text-right">
                      <div className={`text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300 ${hoveredCard === index ? 'animate-pulse' : ''}`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-green-400 font-medium">{stat.trend}</div>
                    </div>
                  </div>
                  <h3 className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">{stat.title}</h3>
                </div>
              ))}
            </div>

            {/* Today's Schedule */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <span className="text-4xl mr-3 animate-bounce">📅</span>
                Today's Schedule
              </h2>
              
              {todayBookings.length > 0 ? (
                <div className="space-y-4">
                  {todayBookings.map((booking, index) => (
                    <div
                      key={booking._id}
                      className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02]"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center text-2xl border-2 border-white/20">
                            👤
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{booking.customerId?.name}</h3>
                            <p className="text-blue-300">{booking.startTime} - {booking.durationHours}h</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getStatusColor(booking.status)} text-white shadow-lg`}>
                            {getStatusIcon(booking.status)} {booking.status}
                          </span>
                          <p className="text-green-400 font-bold mt-2">₹{booking.totalAmount}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-bounce">🌅</div>
                  <p className="text-gray-400 text-lg">No bookings scheduled for today</p>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <span className="text-4xl mr-3 animate-bounce">🚀</span>
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Update Profile', desc: 'Keep your information current', icon: '👤', action: () => setActiveTab('profile'), color: 'from-blue-500 to-indigo-600' },
                  { title: 'View Earnings', desc: 'Track your income and growth', icon: '💰', action: () => setActiveTab('earnings'), color: 'from-green-500 to-teal-600' },
                  { title: 'Manage Bookings', desc: 'Handle customer requests', icon: '📋', action: () => setActiveTab('bookings'), color: 'from-purple-500 to-pink-600' }
                ].map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group text-left"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${action.color} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {action.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{action.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{action.desc}</p>
                  </button>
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
                Booking Requests
                {pendingBookings.length > 0 && (
                  <span className="ml-4 bg-gradient-to-r from-red-500 to-pink-600 text-white px-3 py-1 rounded-full text-sm animate-pulse">
                    {pendingBookings.length} Pending
                  </span>
                )}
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
                              👤
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                                {booking.customerId?.name || 'Customer'}
                              </h3>
                              <p className="text-blue-300 font-medium">{booking.customerId?.phone}</p>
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
                          
                          <div className="flex flex-wrap gap-2">
                            {booking.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleBookingAction(booking._id, 'accepted')}
                                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-1"
                                >
                                  <span>✅</span>
                                  <span>Accept</span>
                                </button>
                                <button
                                  onClick={() => handleBookingAction(booking._id, 'declined')}
                                  className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl hover:from-red-600 hover:to-rose-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-1"
                                >
                                  <span>❌</span>
                                  <span>Decline</span>
                                </button>
                              </>
                            )}
                            
                            {booking.status === 'accepted' && (
                              <button
                                onClick={() => handleBookingAction(booking._id, 'completed')}
                                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-1"
                              >
                                <span>🎉</span>
                                <span>Complete</span>
                              </button>
                            )}
                            
                            <a
                              href={`https://wa.me/${booking.customerId?.phone}`}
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
                  <p className="text-gray-400 mb-8">Complete your profile to start receiving booking requests</p>
                  <button
                    onClick={() => setActiveTab('profile')}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Complete Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === 'earnings' && (
          <div className="animate-fade-in">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <span className="text-4xl mr-3 animate-bounce">💰</span>
                Earnings Overview
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { title: 'Total Earnings', value: `₹${totalEarnings}`, icon: '💰', color: 'from-green-500 to-emerald-600' },
                  { title: 'This Month', value: `₹${Math.floor(totalEarnings * 0.3)}`, icon: '📊', color: 'from-blue-500 to-indigo-600' },
                  { title: 'Average/Job', value: `₹${completedBookings.length > 0 ? Math.floor(totalEarnings / completedBookings.length) : 0}`, icon: '📈', color: 'from-purple-500 to-pink-600' }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {stat.icon}
                    </div>
                    <h3 className="text-gray-300 font-medium mb-2">{stat.title}</h3>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Recent Completed Jobs</h3>
                {completedBookings.length > 0 ? (
                  <div className="space-y-3">
                    {completedBookings.slice(0, 5).map((booking, index) => (
                      <div key={booking._id} className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0">
                        <div>
                          <p className="text-white font-medium">{booking.customerId?.name}</p>
                          <p className="text-gray-400 text-sm">{booking.date}</p>
                        </div>
                        <div className="text-green-400 font-bold">₹{booking.totalAmount}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-center py-8">No completed jobs yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="animate-fade-in">
            <WorkerProfile user={user} onProfileUpdate={fetchData} />
          </div>
        )}
      </div>
    </div>
  )
}

export default WorkerDashboard