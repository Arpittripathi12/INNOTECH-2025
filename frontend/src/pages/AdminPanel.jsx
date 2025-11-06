import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { adminAPI } from '../services/api'

const AdminPanel = () => {
  const { user } = useAuth()
  const [pendingWorkers, setPendingWorkers] = useState([])
  const [analytics, setAnalytics] = useState({})
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')

  const [notifications, setNotifications] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [refreshing, setRefreshing] = useState(false)
  const [showUsersModal, setShowUsersModal] = useState(false)
  const [allUsers, setAllUsers] = useState([])
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [showWorkersModal, setShowWorkersModal] = useState(false)
  const [allWorkers, setAllWorkers] = useState([])
  const [loadingWorkers, setLoadingWorkers] = useState(false)

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchData()
      // Auto-refresh every 30 seconds
      const interval = setInterval(fetchData, 30000)
      return () => clearInterval(interval)
    }
  }, [user])

  const fetchData = async () => {
    try {
      setRefreshing(true)
      const [pendingResponse, analyticsResponse] = await Promise.all([
        adminAPI.getPending(),
        adminAPI.getAnalytics()
      ])
      
      setPendingWorkers(pendingResponse.data)
      setAnalytics(analyticsResponse.data)
      
      // Mock recent activities and notifications
      setRecentActivities([
        { id: 1, action: 'New worker registration', user: 'John Doe', time: '2 mins ago', type: 'info' },
        { id: 2, action: 'Booking completed', user: 'Jane Smith', time: '5 mins ago', type: 'success' },
        { id: 3, action: 'Payment processed', user: 'Mike Johnson', time: '10 mins ago', type: 'success' },
        { id: 4, action: 'Worker verification pending', user: 'Sarah Wilson', time: '15 mins ago', type: 'warning' }
      ])
      
      setNotifications([
        { id: 1, message: `${pendingResponse.data.length} workers pending approval`, type: 'warning' },
        { id: 2, message: 'System running smoothly', type: 'success' }
      ])
    } catch (error) {
      console.error('Error fetching admin data:', error)
      setNotifications([{ id: Date.now(), message: 'Error fetching data', type: 'error' }])
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleWorkerVerification = async (workerId, approved) => {
    try {
      await adminAPI.verifyWorker({ workerId, approved })
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: `Worker ${approved ? 'approved' : 'rejected'} successfully`,
        type: approved ? 'success' : 'info'
      }])
      fetchData()
    } catch (error) {
      console.error('Error verifying worker:', error)
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: 'Error processing verification',
        type: 'error'
      }])
    }
  }

  const fetchAllUsers = async () => {
    try {
      setLoadingUsers(true)
      setShowUsersModal(true)
      const response = await adminAPI.getAllUsers()
      setAllUsers(response.data.users)
    } catch (error) {
      console.error('Error fetching users:', error)
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: 'Error fetching users',
        type: 'error'
      }])
    } finally {
      setLoadingUsers(false)
    }
  }

  const fetchAllWorkers = async () => {
    try {
      setLoadingWorkers(true)
      setShowWorkersModal(true)
      const response = await adminAPI.getAllWorkers()
      setAllWorkers(response.data.workers)
    } catch (error) {
      console.error('Error fetching workers:', error)
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: 'Error fetching workers',
        type: 'error'
      }])
    } finally {
      setLoadingWorkers(false)
    }
  }

  const handleRemoveUser = async (userId) => {
    if (!confirm('Are you sure you want to remove this user?')) return
    
    try {
      await adminAPI.removeUser(userId)
      setAllUsers(prev => prev.filter(user => user._id !== userId))
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: 'User removed successfully',
        type: 'success'
      }])
      fetchData()
    } catch (error) {
      console.error('Error removing user:', error)
      setNotifications(prev => [...prev, {
        id: Date.now(),
        message: 'Error removing user',
        type: 'error'
      }])
    }
  }



  const StatCard = ({ title, value, icon, color, trend, clickable }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
      className={`bg-gradient-to-br ${color} rounded-xl shadow-lg p-6 text-white relative overflow-hidden ${clickable ? 'cursor-pointer' : ''}`}
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white text-opacity-80 text-sm font-medium">{title}</p>
          <motion.p 
            className="text-3xl font-bold mt-2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            {value}
          </motion.p>
          {trend && (
            <p className="text-xs text-white text-opacity-70 mt-1">
              {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}% from last month
            </p>
          )}
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
    </motion.div>
  )

  const ActivityItem = ({ activity }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
    >
      <div className={`w-3 h-3 rounded-full ${
        activity.type === 'success' ? 'bg-green-500' :
        activity.type === 'warning' ? 'bg-yellow-500' :
        activity.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
      }`}></div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
        <p className="text-xs text-gray-500">{activity.user} • {activity.time}</p>
      </div>
    </motion.div>
  )

  const NotificationBanner = ({ notification, onClose }) => (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className={`p-4 rounded-lg mb-4 flex items-center justify-between ${
        notification.type === 'success' ? 'bg-green-100 text-green-800' :
        notification.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
        notification.type === 'error' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
      }`}
    >
      <span>{notification.message}</span>
      <button onClick={() => onClose(notification.id)} className="ml-4 text-lg font-bold opacity-70 hover:opacity-100">
        ×
      </button>
    </motion.div>
  )

  if (!user || user.role !== 'admin') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100"
      >
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600">Admin privileges required to access this panel.</p>
        </div>
      </motion.div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        ></motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-sm border-b"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchData}
                disabled={refreshing}
                className={`px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors ${
                  refreshing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {refreshing ? '🔄' : '↻'} Refresh
              </motion.button>
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0)}
                </div>
                {notifications.length > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                    {notifications.length}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-8">
        {/* Notifications */}
        <AnimatePresence>
          {notifications.map(notification => (
            <NotificationBanner
              key={notification.id}
              notification={notification}
              onClose={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
            />
          ))}
        </AnimatePresence>

        {/* Navigation Tabs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm mb-8"
        >
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'analytics', label: 'Analytics', icon: '📈' }
          ].map(tab => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div onClick={() => fetchAllUsers()}>
                <StatCard
                  title="Total Users"
                  value={analytics.totalUsers || 0}
                  icon="👥"
                  color="from-blue-500 to-blue-600"
                  trend={12}
                  clickable={true}
                />
              </div>
              <div onClick={() => fetchAllWorkers()}>
                <StatCard
                  title="Active Workers"
                  value={analytics.totalWorkers || 0}
                  icon="👷"
                  color="from-green-500 to-green-600"
                  trend={8}
                  clickable={true}
                />
              </div>
              <StatCard
                title="Total Bookings"
                value={analytics.totalBookings || 0}
                icon="📋"
                color="from-purple-500 to-purple-600"
                trend={15}
              />
              <StatCard
                title="Pending Approvals"
                value={analytics.pendingWorkers || 0}
                icon="⏳"
                color="from-orange-500 to-orange-600"
                trend={-5}
              />
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Pending Workers', count: analytics.pendingWorkers, color: 'bg-orange-500' },
                  { title: 'View Analytics', count: '📊', color: 'bg-blue-500', action: () => setActiveTab('analytics') }
                ].map((item, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={item.action}
                    className={`${item.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity`}
                  >
                    <div className="text-2xl font-bold">{item.count}</div>
                    <div className="text-sm mt-1">{item.title}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Pending Workers Section */}
            {pendingWorkers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6">Pending Worker Approvals</h3>
                <div className="space-y-4">
                  {pendingWorkers.slice(0, 3).map((worker, index) => (
                    <motion.div
                      key={worker._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {worker.userId?.name?.charAt(0) || 'W'}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{worker.userId?.name}</h4>
                            <p className="text-sm text-gray-600">{worker.profession} • {worker.experienceYears} years exp</p>
                            <p className="text-xs text-gray-500">{worker.location?.address}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleWorkerVerification(worker._id, true)}
                            className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                          >
                            ✓ Approve
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleWorkerVerification(worker._id, false)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                          >
                            ✗ Reject
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  {pendingWorkers.length > 3 && (
                    <div className="text-center pt-4">
                      <p className="text-gray-600">And {pendingWorkers.length - 3} more workers pending approval...</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}



        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Platform Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">User Growth</h4>
                  <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <p className="text-gray-600">📈 Chart Placeholder</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700">Booking Trends</h4>
                  <div className="h-32 bg-gradient-to-r from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                    <p className="text-gray-600">📊 Chart Placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Users Modal */}
        <AnimatePresence>
          {showUsersModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowUsersModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">All Users</h2>
                    <button
                      onClick={() => setShowUsersModal(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                    >
                      ×
                    </button>
                  </div>
                </div>
                
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                  {loadingUsers ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="spinner"></div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {allUsers.map((user, index) => (
                        <motion.div
                          key={user._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                                user.role === 'admin' ? 'bg-red-500' :
                                user.role === 'worker' ? 'bg-blue-500' : 'bg-green-500'
                              }`}>
                                {user.name.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-800">{user.name}</h4>
                                <p className="text-sm text-gray-600">{user.email}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    user.role === 'admin' ? 'bg-red-100 text-red-800' :
                                    user.role === 'worker' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                                  }`}>
                                    {user.role}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    Joined {new Date(user.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-500">{user.phone}</span>
                              {user.role !== 'admin' && (
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleRemoveUser(user._id)}
                                  className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                                >
                                  Remove
                                </motion.button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Workers Modal */}
        <AnimatePresence>
          {showWorkersModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowWorkersModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[80vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">All Workers ({allWorkers.length})</h2>
                    <button
                      onClick={() => setShowWorkersModal(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                    >
                      ×
                    </button>
                  </div>
                </div>
                
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                  {loadingWorkers ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="spinner"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {allWorkers.map((worker, index) => (
                        <motion.div
                          key={worker._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.02 }}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                              {worker.userId?.name?.charAt(0) || 'W'}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{worker.userId?.name}</h4>
                              <p className="text-sm text-blue-600 font-medium">{worker.profession}</p>
                              <p className="text-xs text-gray-500">{worker.location?.address}</p>
                              <div className="flex items-center space-x-2 mt-2">
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  {worker.experienceYears}y exp
                                </span>
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                  ₹{worker.pricePerHour}/hr
                                </span>
                                <span className={`text-xs px-2 py-1 rounded ${
                                  worker.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {worker.verified ? 'Verified' : 'Pending'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}

export default AdminPanel