import { useState } from 'react'
import { Link } from 'react-router-dom'

const Services = () => {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      title: "Construction & Masonry",
      icon: "🧱",
      description: "Expert masons for all your construction needs",
      workers: ["Brick laying", "Plastering", "Tile work", "Stone work"],
      price: "₹800-1200/day"
    },
    {
      title: "Plumbing Services",
      icon: "🚰",
      description: "Professional plumbing solutions",
      workers: ["Pipe installation", "Leak repairs", "Bathroom fitting", "Water heater service"],
      price: "₹600-1000/day"
    },
    {
      title: "Electrical Work",
      icon: "⚡",
      description: "Certified electricians for safe installations",
      workers: ["Wiring", "Switch installation", "Fan & light fitting", "Electrical repairs"],
      price: "₹1000-1500/day"
    },
    {
      title: "Car Washing & Detailing",
      icon: "🚗",
      description: "Professional car cleaning at your doorstep",
      workers: ["Exterior wash", "Interior cleaning", "Waxing & polishing", "Engine cleaning"],
      price: "₹300-800/service"
    },
    {
      title: "Maid & Housekeeping",
      icon: "🧹",
      description: "Trusted domestic help for your home",
      workers: ["Daily cleaning", "Cooking", "Laundry", "Childcare assistance"],
      price: "₹8000-15000/month"
    },
    {
      title: "Elder Care Services",
      icon: "👴",
      description: "Compassionate care for elderly family members",
      workers: ["Personal care", "Medication reminders", "Companionship", "Physiotherapy support"],
      price: "₹12000-25000/month"
    },
    {
      title: "Pet Care Services",
      icon: "🐕",
      description: "Professional pet care when you're away",
      workers: ["Dog walking", "Pet sitting", "Grooming", "Veterinary visits"],
      price: "₹500-1500/day"
    },
    {
      title: "Bike & Scooter Repair",
      icon: "🏍️",
      description: "On-site motorcycle and scooter servicing",
      workers: ["Engine repair", "Brake service", "Oil change", "Tire replacement"],
      price: "₹200-800/service"
    },
    {
      title: "Laundry & Ironing",
      icon: "👕",
      description: "Professional laundry services at home",
      workers: ["Washing & drying", "Ironing", "Dry cleaning pickup", "Stain removal"],
      price: "₹5-15/piece"
    },
    {
      title: "Driver",
      icon: "🚗",
      description: "Professional driving services for all your transportation needs",
      workers: ["City trips", "Airport transfers", "Outstation travel", "Daily commute"],
      price: "₹300-800/day"
    },
    {
      title: "Event Setup & Decoration",
      icon: "🎉",
      description: "Complete event management and decoration",
      workers: ["Birthday parties", "Wedding decoration", "Corporate events", "Festival setup"],
      price: "₹2000-10000/event"
    },
    {
      title: "Massage & Wellness",
      icon: "💆",
      description: "Professional massage therapy at home",
      workers: ["Therapeutic massage", "Ayurvedic treatment", "Reflexology", "Stress relief"],
      price: "₹800-2000/session"
    },
    {
      title: "Labour",
      icon: "👷",
      description: "General labour services for various tasks",
      workers: ["Loading & unloading", "Moving assistance", "General help", "Manual work"],
      price: "₹500-800/day"
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"></div>
        
        {/* Animated Particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-services opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${Math.random() * 20 + 15}s`
            }}
          >
            <div 
              className="bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-sm"
              style={{
                width: `${Math.random() * 60 + 20}px`,
                height: `${Math.random() * 60 + 20}px`
              }}
            ></div>
          </div>
        ))}
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
            {[...Array(400)].map((_, i) => (
              <div key={i} className="border border-blue-500/20 animate-grid-glow" style={{ animationDelay: `${i * 0.01}s` }}></div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 animate-pulse-text">
            Our Services
          </h1>
          <p className="text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Professional skilled workers for all your home and business needs
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* Service Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => setActiveService(index)}
              className={`bg-white/10 backdrop-blur-lg rounded-2xl p-8 border cursor-pointer transition-all duration-500 transform hover:scale-105 group ${
                activeService === index 
                  ? 'border-blue-400 bg-white/20 shadow-2xl shadow-blue-500/20' 
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <div className="text-center">
                <div className={`text-6xl mb-6 group-hover:scale-110 transition-transform duration-300 ${
                  activeService === index ? 'animate-bounce' : ''
                }`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <div className="text-2xl font-bold text-green-400 mb-4">{service.price}</div>
                <Link
                  to={`/search?profession=${service.title.toLowerCase().split(' ')[0]}`}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium inline-block transform hover:scale-105"
                >
                  Find Workers
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Service View */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="text-5xl mr-4 animate-pulse-slow">{services[activeService].icon}</div>
                <h2 className="text-4xl font-bold text-white">{services[activeService].title}</h2>
              </div>
              <p className="text-xl text-gray-300 mb-8">{services[activeService].description}</p>
              
              <h3 className="text-2xl font-bold text-blue-400 mb-4">What We Offer:</h3>
              <ul className="space-y-3 mb-8">
                {services[activeService].workers.map((worker, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-300">
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    <span className="text-lg">{worker}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-green-400">{services[activeService].price}</span>
                <Link
                  to={`/search?profession=${services[activeService].title.toLowerCase().split(' ')[0]}`}
                  className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-xl hover:from-green-600 hover:to-blue-700 transition-all duration-300 font-semibold transform hover:scale-105 shadow-lg"
                >
                  Book Now
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full mx-auto flex items-center justify-center text-9xl animate-pulse-slow border-4 border-white/20">
                {services[activeService].icon}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-12">Why Choose RuralWorkers?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "✅", title: "Verified Workers", desc: "All workers are background verified" },
              { icon: "⭐", title: "Quality Service", desc: "Highly rated professionals" },
              { icon: "💰", title: "Fair Pricing", desc: "Transparent and competitive rates" },
              { icon: "🛡️", title: "Insured Work", desc: "All work comes with guarantee" }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Find the perfect skilled worker for your project today
          </p>
          <Link
            to="/search"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-12 py-4 rounded-xl text-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg inline-block"
          >
            Browse All Workers
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Services