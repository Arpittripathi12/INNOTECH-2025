import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [role, setRole] = useState('customer')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = isLogin 
        ? { email: formData.email, password: formData.password }
        : { ...formData, role }

      const response = isLogin 
        ? await authAPI.login(data)
        : await authAPI.signup(data)

      login(response.data.token, response.data.user)
      
      if (response.data.user.role === 'worker') {
        navigate('/dashboard/worker')
      } else if (response.data.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/dashboard/customer')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12 px-4">
      {/* Mind-blowing Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"></div>
        
        {/* Morphing Blobs */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`blob-${i}`}
            className={`absolute rounded-full bg-gradient-to-r opacity-20 animate-morph-${i % 3 + 1} blur-xl`}
            style={{
              width: `${Math.random() * 400 + 200}px`,
              height: `${Math.random() * 400 + 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `linear-gradient(${Math.random() * 360}deg, #3B82F6, #8B5CF6, #EC4899)`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 15 + 10}s`
            }}
          ></div>
        ))}
        
        {/* Geometric Shapes */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className={`absolute animate-geometric-${i % 4 + 1} opacity-10`}
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `conic-gradient(from ${Math.random() * 360}deg, #60A5FA, #A78BFA, #F472B6)`,
              clipPath: i % 3 === 0 ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : i % 3 === 1 ? 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' : 'circle(50%)',
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${Math.random() * 12 + 8}s`
            }}
          ></div>
        ))}
        
        {/* Particle System */}
        {[...Array(50)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-particle-float opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${Math.random() * 10 + 15}s`
            }}
          ></div>
        ))}
        
        {/* Glowing Orbs */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`orb-${i}`}
            className="absolute rounded-full animate-glow-pulse"
            style={{
              width: `${Math.random() * 150 + 100}px`,
              height: `${Math.random() * 150 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 100%)`,
              filter: 'blur(20px)',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 6 + 4}s`
            }}
          ></div>
        ))}
      </div>
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-lg rounded-3xl -z-10 border border-white/20 shadow-2xl"></div>
        <div className="text-center px-8 pt-8">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-2">
            {isLogin ? 'Welcome Back!' : 'Join RuralWorkers'}
          </h2>
          <p className="text-white/80 text-lg">
            {isLogin ? 'Sign in to your account' : 'Create your account today'}
          </p>
        </div>
        
        <form className="px-8 pb-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/20 border border-red-400/50 text-red-200 px-4 py-3 rounded-xl backdrop-blur-sm">
              {error}
            </div>
          )}

          {!isLogin && (
            <div className="flex justify-center space-x-6 mb-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="customer"
                  checked={role === 'customer'}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-4 h-4 text-blue-400 bg-white/20 border-white/30 focus:ring-blue-400"
                />
                <span className="text-white font-medium">Customer</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="worker"
                  checked={role === 'worker'}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-4 h-4 text-blue-400 bg-white/20 border-white/30 focus:ring-blue-400"
                />
                <span className="text-white font-medium">Worker</span>
              </label>
            </div>
          )}

          <div className="space-y-4">
            {!isLogin && (
              <input
                name="name"
                type="text"
                required
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
              />
            )}
            
            <input
              name="email"
              type="email"
              required
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
            />
            
            <input
              name="password"
              type="password"
              required
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
            />
            
            {!isLogin && (
              <input
                name="phone"
                type="tel"
                required
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-300 hover:text-white transition-colors duration-300 font-medium"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Auth