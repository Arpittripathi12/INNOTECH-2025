import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  const [activeSection, setActiveSection] = useState(0)
  const [counters, setCounters] = useState({ workers: 0, customers: 0, projects: 0, cities: 0 })

  useEffect(() => {
    // Animate counters
    const timer = setInterval(() => {
      setCounters(prev => ({
        workers: prev.workers < 5000 ? prev.workers + 50 : 5000,
        customers: prev.customers < 12000 ? prev.customers + 120 : 12000,
        projects: prev.projects < 25000 ? prev.projects + 250 : 25000,
        cities: prev.cities < 150 ? prev.cities + 2 : 150
      }))
    }, 50)

    return () => clearInterval(timer)
  }, [])

  const sections = [
    { title: "Our Mission", icon: "🎯" },
    { title: "Our Vision", icon: "👁️" },
    { title: "Our Values", icon: "💎" },
    { title: "Our Team", icon: "👥" }
  ]

  const teamMembers = [
    { name: "Ayush Verma", role: "CEO & Founder", image: "👨‍💼", experience: "15+ years" },
    { name: "Arpit Tripathi", role: "CTO", image: "👩‍💻", experience: "12+ years" },
    { name: "Subhankar", role: "Head of Operations", image: "👨‍🔧", experience: "10+ years" },
    { name: "Ayush Chaurasiya", role: "Head of Marketing", image: "👩‍💼", experience: "8+ years" }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ultra-Modern Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"></div>
        
        {/* Animated Mesh Gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/20 via-transparent to-purple-600/20 animate-mesh-1"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-pink-600/20 to-transparent animate-mesh-2"></div>
        </div>
        
        {/* Floating Geometric Shapes */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className={`absolute animate-float-about opacity-20`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 15 + 10}s`
            }}
          >
            <div 
              className={`bg-gradient-to-r from-blue-400/30 to-purple-400/30 blur-sm`}
              style={{
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                clipPath: i % 3 === 0 ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 
                          i % 3 === 1 ? 'circle(50%)' : 
                          'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
              }}
            ></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 animate-pulse-text">
            About RuralWorkers
          </h1>
          <p className="text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Bridging the gap between skilled rural workers and urban opportunities through technology and trust
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {[
            { label: "Skilled Workers", value: counters.workers, suffix: "+", icon: "👷" },
            { label: "Happy Customers", value: counters.customers, suffix: "+", icon: "😊" },
            { label: "Projects Completed", value: counters.projects, suffix: "+", icon: "✅" },
            { label: "Cities Covered", value: counters.cities, suffix: "+", icon: "🏙️" }
          ].map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value.toLocaleString()}{stat.suffix}</div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Sections */}
        <div className="mb-20">
          <div className="flex justify-center mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20">
              {sections.map((section, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSection(index)}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 flex items-center space-x-2 ${
                    activeSection === index 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="text-xl">{section.icon}</span>
                  <span className="font-medium">{section.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 min-h-[400px]">
            {activeSection === 0 && (
              <div className="animate-fade-in">
                <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Mission 🎯</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <p className="text-xl text-gray-300 leading-relaxed mb-6">
                      To empower rural skilled workers by connecting them with opportunities in urban areas, 
                      creating a sustainable ecosystem that benefits both workers and customers.
                    </p>
                    <ul className="space-y-4">
                      {[
                        "Bridge the urban-rural employment gap",
                        "Provide fair wages and opportunities",
                        "Build trust through verified profiles",
                        "Support local communities"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center space-x-3 text-gray-300">
                          <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full mx-auto flex items-center justify-center text-8xl animate-pulse-slow">
                      🎯
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Vision 👁️</h2>
                <div className="text-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mx-auto flex items-center justify-center text-8xl mb-8 animate-pulse-slow">
                    👁️
                  </div>
                  <p className="text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8">
                    To become India's most trusted platform for skilled workers, creating millions of employment 
                    opportunities and transforming rural livelihoods through technology.
                  </p>
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      { title: "Digital Inclusion", desc: "Bringing rural workers into the digital economy" },
                      { title: "Skill Development", desc: "Continuous training and upskilling programs" },
                      { title: "Economic Growth", desc: "Contributing to India's economic development" }
                    ].map((item, i) => (
                      <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-gray-300">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Values 💎</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { icon: "🤝", title: "Trust", desc: "Building reliable relationships between workers and customers" },
                    { icon: "⚡", title: "Quality", desc: "Ensuring high standards in every service delivery" },
                    { icon: "🌱", title: "Growth", desc: "Fostering continuous learning and development" },
                    { icon: "❤️", title: "Empathy", desc: "Understanding and addressing real-world challenges" }
                  ].map((value, i) => (
                    <div key={i} className="bg-white/5 rounded-2xl p-8 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group">
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
                      <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                      <p className="text-gray-300">{value.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 3 && (
              <div className="animate-fade-in">
                <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Team 👥</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {teamMembers.map((member, i) => (
                    <div key={i} className="bg-white/5 rounded-2xl p-8 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                        {member.image}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                      <p className="text-blue-400 font-medium mb-2">{member.role}</p>
                      <p className="text-gray-400 text-sm">{member.experience}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
          <h2 className="text-4xl font-bold text-white mb-6">Join Our Mission</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of the change. Whether you're a skilled worker or looking for services, 
            we're here to connect and empower communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register/worker"
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-center"
            >
              Join as Worker
            </Link>
            <Link 
              to="/search"
              className="bg-white/10 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transform hover:scale-105 transition-all duration-300 border border-white/20 text-center"
            >
              Find Workers
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About