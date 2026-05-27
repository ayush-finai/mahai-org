import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../LanguageContext'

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

  const { language, setLanguage, t } = useLanguage()

  const navLinks = [
    { to: '/', labelKey: 'nav.home' },
    { to: '/about', labelKey: 'nav.about' },
    { to: '/pillars', labelKey: 'nav.pillars' },
    { to: '/use-cases', labelKey: 'nav.useCases' },
    { to: '/research', labelKey: 'nav.research' },
    { to: '/responsible-ai', labelKey: 'nav.responsibleAI' },
    { to: '/collaborate', labelKey: 'nav.collaborate' },
    { to: '/events', labelKey: 'nav.events' },
    { to: '/contact', labelKey: 'nav.contact' },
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
          <div className="hidden md:flex items-center gap-6">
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
                {t(link.labelKey)}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-md border border-border bg-white px-3 py-2 text-sm text-navy focus:border-teal focus:outline-none"
            >
              <option value="mr">{t('language.marathi')}</option>
              <option value="hi">{t('language.hindi')}</option>
              <option value="en">{t('language.english')}</option>
            </select>
            <Link
              to="/collaborate"
              className="bg-navy-light hover:bg-navy text-white px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              {t('cta.joinEcosystem')}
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
                {t(link.labelKey)}
              </NavLink>
            ))}
            <div className="px-4 py-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-navy focus:border-teal focus:outline-none"
              >
                <option value="mr">{t('language.marathi')}</option>
                <option value="hi">{t('language.hindi')}</option>
                <option value="en">{t('language.english')}</option>
              </select>
            </div>
            <div className="px-4 py-3">
              <Link
                to="/collaborate"
                className="w-full bg-navy-light hover:bg-navy text-white px-4 py-2 rounded-md font-semibold transition-all inline-block text-center"
              >
                {t('cta.joinEcosystem')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
