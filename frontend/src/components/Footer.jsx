import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white py-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20 animate-gradient-shift"></div>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-float-footer blur-xl"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 15 + 20}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-slow">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
                </svg>
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">RuralWorkers</h3>
            </div>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">Connecting rural skilled workers with customers across India. Building trust, creating opportunities.</p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-300">
                  <span className="text-blue-400">📧</span>
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300">contact@ruralworkers.com</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                  <span className="text-green-400">📞</span>
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-300">
                  <span className="text-purple-400">📍</span>
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300">Ghaziabad , Delhi-NCR , India</span>
              </div>
            </div>
          </div>
          
          {/* For Customers */}
          <div className="group">
            <h4 className="text-xl font-bold mb-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300">For Customers</h4>
            <ul className="space-y-3">
              <li><Link to="/search" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>🔍</span><span>Find Workers</span></Link></li>
              <li><Link to="/dashboard/customer" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>📋</span><span>My Bookings</span></Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>⭐</span><span>Reviews</span></Link></li>
              <li><Link to="/help" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>❓</span><span>Help Center</span></Link></li>
            </ul>
          </div>
          
          {/* For Workers */}
          <div className="group">
            <h4 className="text-xl font-bold mb-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300">For Workers</h4>
            <ul className="space-y-3">
              <li><Link to="/register/worker" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>👷</span><span>Join as Worker</span></Link></li>
              <li><Link to="/dashboard/worker" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>📊</span><span>Worker Dashboard</span></Link></li>
              <li><Link to="/earnings" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>💰</span><span>Earnings</span></Link></li>
              <li><Link to="/training" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>🎓</span><span>Training</span></Link></li>
            </ul>
          </div>
          
          {/* Company & Support */}
          <div className="group">
            <h4 className="text-xl font-bold mb-6 text-pink-400 group-hover:text-pink-300 transition-colors duration-300">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>ℹ️</span><span>About Us</span></Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>📞</span><span>Contact</span></Link></li>
              <li><Link to="/careers" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>💼</span><span>Careers</span></Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>🔒</span><span>Privacy Policy</span></Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center space-x-2"><span>📄</span><span>Terms of Service</span></Link></li>
            </ul>
          </div>
        </div>
        
        {/* Social Media & Newsletter */}
        <div className="border-t border-gray-700/50 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Social Media */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 font-medium">Follow Us:</span>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-blue-600/20 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300 group">
                  <span className="text-blue-400 group-hover:text-white">📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-400/20 rounded-full flex items-center justify-center hover:bg-blue-400 hover:scale-110 transition-all duration-300 group">
                  <span className="text-blue-300 group-hover:text-white">🐦</span>
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600/20 rounded-full flex items-center justify-center hover:bg-pink-600 hover:scale-110 transition-all duration-300 group">
                  <span className="text-pink-400 group-hover:text-white">📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-700/20 rounded-full flex items-center justify-center hover:bg-blue-700 hover:scale-110 transition-all duration-300 group">
                  <span className="text-blue-500 group-hover:text-white">💼</span>
                </a>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 font-medium">Stay Updated:</span>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="px-4 py-2 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
                />
                <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-r-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-700/50 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400">&copy; 2024 RuralWorkers. All rights reserved.</p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-gray-400">Made with ❤️ in India</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-400">Empowering Rural Communities</span>
            </div>
          </div>
          </div>
      </div>
    </footer>
  )
}

export default Footer