import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { workerAPI } from '../services/api'

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('')
  const [topWorkers, setTopWorkers] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchTopWorkers()
  }, [])

  const fetchTopWorkers = async () => {
    try {
      const response = await workerAPI.search({ verified: true, limit: 6 })
      const workers = response.data.map(worker => ({
        ...worker,
        rating: 4.5 + Math.random() * 0.5 // Random rating between 4.5-5.0
      }))
      setTopWorkers(workers)
    } catch (error) {
      console.error('Error fetching workers:', error)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/search?profession=${searchTerm}&location=${location}`)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 animate-gradient"></div>
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className={`absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 animate-float-${i % 3 + 1}`}
            style={{
              width: `${Math.random() * 80 + 40}px`,
              height: `${Math.random() * 80 + 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${Math.random() * 8 + 12}s`
            }}
          ></div>
        ))}
        
        {/* Pulsing Circles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`pulse-${i}`}
            className="absolute rounded-full border-2 border-pink-300/30 animate-pulse-ring"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 3}s`
            }}
          ></div>
        ))}
        
        {/* Moving Waves */}
        <div className="absolute inset-0 animate-wave-1 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
            <path d="M0,400 Q300,200 600,400 T1200,400 V800 H0 Z" fill="url(#wave1)"/>
            <defs>
              <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6"/>
                <stop offset="100%" stopColor="#8B5CF6"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute inset-0 animate-wave-2 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
            <path d="M0,500 Q400,300 800,500 T1200,500 V800 H0 Z" fill="url(#wave2)"/>
            <defs>
              <linearGradient id="wave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EC4899"/>
                <stop offset="100%" stopColor="#F59E0B"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Find Skilled Workers Near You
          </h1>
          <p className="text-xl mb-8">
            Connect with trusted masons, plumbers, electricians, carpenters, and more
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white rounded-lg p-4 flex gap-4">
            <input
              type="text"
              placeholder="What service do you need?"
              style={{textAlign:"center"}}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 text-gray-700 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            
            <button
              type="submit"
              className="bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 font-semibold"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Mason', icon: '🧱' },
              { name: 'Plumber', icon: '🚰' },
              { name: 'Electrician', icon: '⚡' },
              { name: 'Carpenter', icon: '🔨' },
              { name: 'Painter', icon: '🎨' },
              { name: 'Mechanic', icon: '🔧' },
              { name: 'Gardener', icon: '🌱' },
              { name: 'Cleaner', icon: '🧽' }
            ].map((service) => (
              <Link
                key={service.name}
                to={`/search?profession=${service.name}`}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-800">{service.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Workers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Top Rated Workers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topWorkers.map((worker, index) => (
              <div key={worker._id} className="group perspective-1000">
                <div className="relative w-full h-96 transform-style-preserve-3d transition-transform duration-700 group-hover:rotate-y-180">
                  {/* Front of card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-100 backface-hidden overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                    <div className="p-8 h-full flex flex-col justify-between">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                          <span className="text-2xl text-white font-bold">{worker.userId?.name.charAt(0)}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{worker.userId?.name}</h3>
                        <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-3 capitalize">
                          {worker.profession}
                        </div>
                        <p className="text-gray-600 mb-4">{worker.experienceYears} years experience</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                          <span className="text-gray-600 font-medium">Daily Rate</span>
                          <span className="text-2xl font-bold text-primary">₹{worker.pricePerDay}</span>
                        </div>
                        <div className="flex justify-center items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-lg ${i < Math.floor(worker.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                          ))}
                          <span className="ml-2 text-gray-600 font-semibold">{worker.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Back of card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-2xl shadow-xl backface-hidden rotate-y-180 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
                    <div className="p-8 h-full flex flex-col justify-center items-center text-white text-center relative z-10">
                      <div className="w-16 h-16 bg-white/20 rounded-full mb-6 flex items-center justify-center">
                        <span className="text-2xl">✨</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{worker.userId?.name}</h3>
                      <p className="text-white/90 mb-2 text-lg">Professional {worker.profession}</p>
                      <p className="text-white/80 mb-8">Verified & Trusted</p>
                      <Link
                        to={`/worker/${worker._id}`}
                        className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        Hire Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home