import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/pillars', label: 'Pillars' },
    { to: '/use-cases', label: 'Use Cases' },
    { to: '/research', label: 'Research' },
    { to: '/responsible-ai', label: 'Responsible AI' },
    { to: '/collaborate', label: 'Collaborate' },
    { to: '/events', label: 'Events' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-md bg-white' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
            <span className="font-serif font-bold text-2xl text-navy">MAHA</span>
            <span className="font-serif font-bold text-2xl text-teal">AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `font-medium transition-colors text-sm ${
                    isActive
                      ? 'text-teal border-b-2 border-teal'
                      : 'text-navy hover:text-teal'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/collaborate"
              className="bg-navy-light hover:bg-navy text-white px-6 py-2.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Join Ecosystem
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-navy"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-md font-medium transition-colors ${
                    isActive
                      ? 'bg-sky text-teal'
                      : 'text-navy hover:bg-sky'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="px-4 py-3">
              <Link
                to="/collaborate"
                className="w-full bg-navy-light hover:bg-navy text-white py-2.5 rounded-md font-semibold transition-all inline-block text-center"
              >
                Join Ecosystem
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
