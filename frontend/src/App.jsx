import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Auth from './pages/Auth'
import WorkerRegister from './pages/WorkerRegister'
import Search from './pages/Search'
import WorkerProfile from './pages/WorkerProfile'
import Booking from './pages/Booking'
import CustomerDashboard from './pages/CustomerDashboard'
import WorkerDashboard from './pages/WorkerDashboard'
import AdminPanel from './pages/AdminPanel'
import About from './pages/About'
import Services from './pages/Services'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/register/worker" element={<WorkerRegister />} />
              <Route path="/search" element={<Search />} />
              <Route path="/worker/:id" element={<WorkerProfile />} />
              <Route path="/booking/:workerId" element={<Booking />} />
              <Route path="/dashboard/customer" element={<CustomerDashboard />} />
              <Route path="/dashboard/worker" element={<WorkerDashboard />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App