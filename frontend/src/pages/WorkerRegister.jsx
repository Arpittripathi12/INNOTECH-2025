import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { workerAPI } from '../services/api'

const WorkerRegister = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    profession: '',
    skills: '',
    experienceYears: '',
    pricePerHour: '',
    pricePerDay: '',
    address: '',
    serviceRadiusKm: '25',
    availability: []
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleAvailabilityChange = (day) => {
    const availability = formData.availability.includes(day)
      ? formData.availability.filter(d => d !== day)
      : [...formData.availability, day]
    setFormData({ ...formData, availability })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Get user location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const workerData = {
            ...formData,
            skills: formData.skills.split(',').map(s => s.trim()),
            experienceYears: Number(formData.experienceYears),
            pricePerHour: Number(formData.pricePerHour),
            pricePerDay: Number(formData.pricePerDay),
            serviceRadiusKm: Number(formData.serviceRadiusKm),
            location: {
              type: 'Point',
              coordinates: [position.coords.longitude, position.coords.latitude],
              address: formData.address
            }
          }

          await workerAPI.create(workerData)
          navigate('/dashboard/worker')
        })
      } else {
        setError('Location access is required to register as a worker')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error registering worker profile')
    } finally {
      setLoading(false)
    }
  }

  if (!user || user.role !== 'worker') {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Please login as a worker to access this page.</p>
      </div>
    )
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Register as Worker</h1>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profession</label>
              <select
                name="profession"
                required
                value={formData.profession}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select Profession</option>
                <option value="Mason">Mason</option>
                <option value="Plumber">Plumber</option>
                <option value="Electrician">Electrician</option>
                <option value="Carpenter">Carpenter</option>
                <option value="Painter">Painter</option>
                <option value="Mechanic">Mechanic</option>
                <option value="Gardener">Gardener</option>
                <option value="Cleaner">Cleaner</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience (Years)</label>
              <input
                type="number"
                name="experienceYears"
                required
                min="0"
                value={formData.experienceYears}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Skills (comma separated)</label>
            <input
              type="text"
              name="skills"
              placeholder="e.g., Brick laying, Plastering, Tile work"
              value={formData.skills}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price per Hour (₹)</label>
              <input
                type="number"
                name="pricePerHour"
                required
                min="0"
                value={formData.pricePerHour}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price per Day (₹)</label>
              <input
                type="number"
                name="pricePerDay"
                required
                min="0"
                value={formData.pricePerDay}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Address</label>
            <textarea
              name="address"
              required
              rows={3}
              placeholder="Enter your service area address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Radius (km)</label>
            <input
              type="number"
              name="serviceRadiusKm"
              min="1"
              max="100"
              value={formData.serviceRadiusKm}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {days.map(day => (
                <label key={day} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.availability.includes(day)}
                    onChange={() => handleAvailabilityChange(day)}
                    className="mr-2"
                  />
                  {day}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? 'Registering...' : 'Register Worker Profile'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default WorkerRegister