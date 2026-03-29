import { useEffect, useRef, useState } from 'react'
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Apps from './pages/Apps'
import AppDetails from './pages/AppDetails'
import Installation from './pages/Installation'
import MyInstallation from './pages/MyInstallation'
import ErrorPage from './pages/ErrorPage'
import Loading from './components/Loading'

function AppRoutes() {
  const location = useLocation()
  const [routeLoading, setRouteLoading] = useState(false)
  const initialRender = useRef(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (initialRender.current) {
      initialRender.current = false
      return
    }
    setRouteLoading(true)
    const timer = setTimeout(() => setRouteLoading(false), 300)
    return () => clearTimeout(timer)
  }, [location])

  if (routeLoading) {
    return <Loading />
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/apps" element={<Apps />} />
      <Route path="/installation" element={<Installation />} />
      <Route path="/my-installation" element={<MyInstallation />} />
      <Route path="/app/:id" element={<AppDetails />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#667eea', color: '#fff' }
          }}
        />
      </div>
    </Router>
  )
}

export default App
