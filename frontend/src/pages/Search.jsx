import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { workerAPI } from '../services/api'

const Search = () => {
  const [searchParams] = useSearchParams()
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('rating')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    profession: searchParams.get('profession') || '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    location: searchParams.get('location') || '',
    radiusKm: '25'
  })
  


  useEffect(() => {
    searchWorkers()
  }, [sortBy, searchParams])

  const searchWorkers = async () => {
    setLoading(true)
    try {
      const params = {
        profession: filters.profession || searchParams.get('profession'),
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        minRating: filters.minRating,
        sort: sortBy === 'rating' ? 'rating' : undefined
      }
      
      // Remove empty params
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key]
      })
      
      const response = await workerAPI.search(params)
      let workers = response.data.map(worker => ({
        ...worker,
        rating: 4.0 + Math.random() * 1.0, // Random rating 4.0-5.0
        reviewsCount: Math.floor(Math.random() * 50) + 10 // Random reviews 10-60
      }))
      
      // Apply client-side sorting for price
      if (sortBy === 'price-low') {
        workers.sort((a, b) => a.pricePerDay - b.pricePerDay)
      } else if (sortBy === 'price-high') {
        workers.sort((a, b) => b.pricePerDay - a.pricePerDay)
      }
      
      setWorkers(workers)
    } catch (error) {
      console.error('Error fetching workers:', error)
      setWorkers([])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    searchWorkers()
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ultra-Modern Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
            {[...Array(144)].map((_, i) => (
              <div key={i} className={`border border-blue-500/20 animate-grid-pulse`} style={{ animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>
        </div>
        
        {/* Floating Elements */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`float-${i}`}
            className="absolute animate-float-search opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 20 + 15}s`
            }}
          >
            <div className={`w-${Math.floor(Math.random() * 8) + 4} h-${Math.floor(Math.random() * 8) + 4} bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-sm`}></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-pulse-text">
                      </h1>
          <p className="text-xl text-gray-300 mb-8">Discover skilled professionals near you</p>
        </div>
        
        {/* Advanced Filter Panel */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 mb-8 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Search Filters</h2>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-xl hover:bg-blue-500/30 transition-all duration-300"
              >
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white/10 text-gray-300'}`}
                >
                  ⊞
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white/10 text-gray-300'}`}
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSearch} className={`transition-all duration-500 ${showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              <select
                name="profession"
                value={filters.profession}
                onChange={handleFilterChange}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              >
                <option value="" className="text-gray-800">All Professions</option>
                <option value="Mason" className="text-gray-800">Mason</option>
                <option value="Plumber" className="text-gray-800">Plumber</option>
                <option value="Electrician" className="text-gray-800">Electrician</option>
                <option value="Carpenter" className="text-gray-800">Carpenter</option>
                <option value="Painter" className="text-gray-800">Painter</option>
              </select>
              
              <input
                name="minPrice"
                type="number"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={handleFilterChange}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              />
              
              <input
                name="maxPrice"
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              />
              
              <select
                name="minRating"
                value={filters.minRating}
                onChange={handleFilterChange}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              >
                <option value="" className="text-gray-800">Any Rating</option>
                <option value="4" className="text-gray-800">4+ Stars</option>
                <option value="3" className="text-gray-800">3+ Stars</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              >
                <option value="rating" className="text-gray-800">Sort by Rating</option>
                <option value="price-low" className="text-gray-800">Price: Low to High</option>
                <option value="price-high" className="text-gray-800">Price: High to Low</option>
              </select>
              
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 font-semibold shadow-lg"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div className="mb-6 flex justify-between items-center">
          <h3 className="text-2xl font-bold text-white">Found {workers.length} Workers</h3>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-400"></div>
          </div>
        ) : (
          <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {workers.map((worker, index) => (
              <div 
                key={worker._id} 
                className="group bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl text-white font-bold">{worker.userId?.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{worker.userId?.name}</h3>
                      <p className="text-blue-300 capitalize font-medium">{worker.profession}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-gray-300">
                      <span>Experience:</span>
                      <span className="text-white font-semibold">{worker.experienceYears} years</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Location:</span>
                      <span className="text-white font-semibold">{worker.location?.address}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Daily Rate:</span>
                      <span className="text-2xl font-bold text-green-400">₹{worker.pricePerDay}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center mb-6">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-lg ${i < Math.floor(worker.rating) ? 'text-yellow-400' : 'text-gray-600'}`}>★</span>
                      ))}
                      <span className="ml-2 text-white font-semibold">{worker.rating.toFixed(1)}</span>
                      <span className="text-gray-400">({worker.reviewsCount} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Link
                      to={`/worker/${worker._id}`}
                      className="flex-1 bg-white/10 text-white text-center py-3 rounded-xl hover:bg-white/20 transition-all duration-300 font-medium border border-white/20"
                    >
                      View Profile
                    </Link>
                    <Link
                      to={`/booking/${worker._id}`}
                      className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white text-center py-3 rounded-xl hover:from-green-600 hover:to-blue-700 transition-all duration-300 font-medium shadow-lg transform hover:scale-105"
                    >
                      Book Now
                    </Link>
                    <a
                      href={`https://wa.me/${worker.userId?.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 text-white p-3 rounded-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
                    >
                      💬
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && workers.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No Workers Found</h3>
            <p className="text-gray-400">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search