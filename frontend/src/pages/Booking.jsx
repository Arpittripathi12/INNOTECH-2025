import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { workerAPI, bookingAPI } from '../services/api'

const Booking = () => {
  const { workerId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const [worker, setWorker] = useState(null)
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    durationHours: 8,
    address: '',
    paymentMethod: 'cash'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/auth')
      return
    }
    fetchWorker()
  }, [workerId, user])

  const fetchWorker = async () => {
    try {
      const response = await workerAPI.getById(workerId)
      setWorker(response.data)
    } catch (error) {
      console.error('Error fetching worker:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const calculateTotal = () => {
    if (!worker) return 0
    const isFullDay = formData.durationHours >= 8
    return isFullDay ? worker.pricePerDay : worker.pricePerHour * formData.durationHours
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Get user location for lat/lng
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const bookingData = {
            ...formData,
            workerId,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            totalAmount: calculateTotal()
          }

          await bookingAPI.create(bookingData)
          navigate('/dashboard/customer')
        })
      } else {
        // Fallback without location
        const bookingData = {
          ...formData,
          workerId,
          lat: 0,
          lng: 0,
          totalAmount: calculateTotal()
        }

        await bookingAPI.create(bookingData)
        navigate('/dashboard/customer')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error creating booking')
    } finally {
      setLoading(false)
    }
  }

  if (!worker) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Book {worker.userId?.name}</h1>
        
        {/* Worker Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-semibold">{worker.userId?.name}</h2>
              <p className="text-gray-600">{worker.profession}</p>
              <p className="text-gray-600">{worker.experienceYears} years experience</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">₹{worker.pricePerDay}/day</p>
              <p className="text-gray-600">₹{worker.pricePerHour}/hour</p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <input
                type="time"
                name="startTime"
                required
                value={formData.startTime}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration (hours)</label>
            <select
              name="durationHours"
              value={formData.durationHours}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value={2}>2 hours</option>
              <option value={4}>4 hours</option>
              <option value={6}>6 hours</option>
              <option value={8}>Full day (8 hours)</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Work Address</label>
            <textarea
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              rows={3}
              placeholder="Enter the complete address where work needs to be done"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
              <option value="card">Card</option>
            </select>
          </div>

          {/* Total */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-primary">₹{calculateTotal()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? 'Creating Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Booking