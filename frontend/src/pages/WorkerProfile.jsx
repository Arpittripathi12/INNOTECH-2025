import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { workerAPI, reviewAPI } from '../services/api'

const WorkerProfile = () => {
  const { id } = useParams()
  const [worker, setWorker] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorkerData()
  }, [id])

  const fetchWorkerData = async () => {
    try {
      const [workerResponse, reviewsResponse] = await Promise.all([
        workerAPI.getById(id),
        reviewAPI.getWorkerReviews(id)
      ])
      
      setWorker(workerResponse.data)
      setReviews(reviewsResponse.data)
    } catch (error) {
      console.error('Error fetching worker data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading...</div>
  }

  if (!worker) {
    return <div className="container mx-auto px-4 py-8 text-center">Worker not found</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Worker Info */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold mb-4">{worker.userId?.name}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-gray-600 mb-2">
                  <strong>Profession:</strong> {worker.profession}
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Experience:</strong> {worker.experienceYears} years
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Location:</strong> {worker.location?.address}
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Service Radius:</strong> {worker.serviceRadiusKm} km
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">
                  <strong>Price per Hour:</strong> ₹{worker.pricePerHour}
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Price per Day:</strong> ₹{worker.pricePerDay}
                </p>
                <div className="flex items-center mb-2">
                  <strong className="text-gray-600 mr-2">Rating:</strong>
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1">{worker.rating.toFixed(1)}</span>
                  <span className="text-gray-500 ml-1">({worker.reviewsCount} reviews)</span>
                </div>
                <p className="text-gray-600 mb-2">
                  <strong>Phone:</strong> {worker.userId?.phone}
                </p>
              </div>
            </div>
            
            {worker.skills && worker.skills.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {worker.skills.map((skill, index) => (
                    <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Reviews</h2>
            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review._id} className="border-b pb-4">
                    <div className="flex items-center mb-2">
                      <span className="font-semibold">{review.customerId?.name}</span>
                      <div className="flex items-center ml-4">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-${i < review.rating ? 'yellow' : 'gray'}-400`}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                    <p className="text-sm text-gray-400 mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
          </div>
        </div>

        {/* Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h3 className="text-xl font-bold mb-4">Book This Worker</h3>
            <div className="mb-4">
              <p className="text-2xl font-bold text-primary">₹{worker.pricePerDay}/day</p>
              <p className="text-gray-600">₹{worker.pricePerHour}/hour</p>
            </div>
            
            <Link
              to={`/booking/${worker._id}`}
              className="block w-full bg-primary text-white text-center py-3 rounded-lg hover:bg-primary/90 mb-3"
            >
              Book Now
            </Link>
            
            <a
              href={`https://wa.me/${worker.userId?.phone}?text=Hi%20I%20need%20a%20service`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-500 text-white text-center py-3 rounded-lg hover:bg-green-600"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkerProfile