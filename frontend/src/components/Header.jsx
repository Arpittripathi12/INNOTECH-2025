import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-gradient-to-r from-white via-blue-50 to-purple-50 shadow-xl border-b border-gray-100 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 text-2xl font-bold text-primary group">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <svg className="w-7 h-7 text-white group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
            </svg>
          </div>
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">RuralWorkers</span>
        </Link>
        
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="relative text-gray-700 hover:text-primary font-medium transition-all duration-300 group">
            <span className="relative z-10">Home</span>
            <div className="absolute inset-0 bg-green-500/2 0 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
          </Link>
          <Link to="/search" className="relative text-gray-700 hover:text-primary font-medium transition-all duration-300 group">
            <span className="relative z-10">Find Workers</span>
            <div className="absolute inset-0 bg-green-500/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
          </Link>
          <Link to="/about" className="relative text-gray-700 hover:text-primary font-medium transition-all duration-300 group">
            <span className="relative z-10">About Us</span>
            <div className="absolute inset-0 bg-green-500/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
          </Link>
          <Link to="/services" className="relative text-gray-700 hover:text-primary font-medium transition-all duration-300 group">
            <span className="relative z-10">Services</span>
            <div className="absolute inset-0 bg-green-500/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
          </Link>
          {user?.role === 'worker' && (
            <Link to="/register/worker" className="relative text-gray-700 hover:text-primary font-medium transition-all duration-300 group">
              <span className="relative z-10">Register as Worker</span>
              <div className="absolute inset-0 bg-green-500/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
            </Link>
          )}
        </nav>

        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/50 rounded-full px-4 py-2 shadow-sm">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>
                </div>
                <span className="text-gray-700 font-medium">Hi, {user.name}</span>
              </div>
              <Link 
                to={`/dashboard/${user.role}`}
                className="bg-gradient-to-r from-primary to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-medium"
              >
                Dashboard
              </Link>
              <button 
                onClick={handleLogout}
                className="text-gray-700 hover:text-red-500 font-medium transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link 
              to="/auth"
              className="bg-gradient-to-r from-primary to-purple-600 text-white px-6 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-medium"
            >
              Login / Sign Up
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header