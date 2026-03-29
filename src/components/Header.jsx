import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Github, Home, Package, Download, User, Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <NavLink to="/" className="flex items-center space-x-2 group">
            <img src={logo} alt="Hero IO" className="h-10 w-10 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold bg-gradient-to-r from-hero to-primary-600 bg-clip-text text-transparent">
              Hero IO
            </span>
          </NavLink>

          <nav className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              <Home className="inline-block w-4 h-4 mr-1" />
              Home
            </NavLink>
            <NavLink 
              to="/apps" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              <Package className="inline-block w-4 h-4 mr-1" />
              Apps
            </NavLink>
            <NavLink 
              to="/installation" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              <Download className="inline-block w-4 h-4 mr-1" />
              Installation
            </NavLink>
            <NavLink 
              to="/my-installation" 
              className="px-3 py-2 rounded-lg font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors flex items-center"
            >
              <User className="w-4 h-4 mr-1" />
              My Installation
            </NavLink>
          </nav>

          <a 
            href="https://github.com/yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary flex items-center space-x-2 hidden lg:flex"
          >
            <Github className="w-5 h-5" />
            <span>Contribution</span>
          </a>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-6">
          <nav className="space-y-3 pt-4">
            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 font-medium transition-colors ${
                  isActive ? 'bg-primary-600 text-white' : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/apps"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 font-medium transition-colors ${
                  isActive ? 'bg-primary-600 text-white' : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              Apps
            </NavLink>
            <NavLink
              to="/installation"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 font-medium transition-colors ${
                  isActive ? 'bg-primary-600 text-white' : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`
              }
            >
              Installation
            </NavLink>
            <NavLink
              to="/my-installation"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              My Installation
            </NavLink>
          </nav>
          <div className="mt-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full flex items-center justify-center"
            >
              <Github className="w-5 h-5 mr-2" />
              Contribution
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
