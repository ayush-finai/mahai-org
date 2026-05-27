import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Lightbulb,
  Heart,
  DollarSign,
  Building2,
  Microscope,
  ArrowRight,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import collaborateBanner from '../collabrate-banner.png'
import { formatAmpersand } from '../utils/SimpleAmpersand'
import { useLanguage } from '../LanguageContext'

const collaborationCategories = [
  {
    icon: BookOpen,
    titleKey: 'collaborate.categories.academia',
    descriptionKey: 'collaborate.categories.academiaDesc',
    ctaKey: 'collaborate.categories.ctaAcademia',
  },
  {
    icon: Lightbulb,
    titleKey: 'collaborate.categories.startups',
    descriptionKey: 'collaborate.categories.startupsDesc',
    ctaKey: 'collaborate.categories.ctaStartups',
  },
  {
    icon: Heart,
    titleKey: 'collaborate.categories.csr',
    descriptionKey: 'collaborate.categories.csrDesc',
    ctaKey: 'collaborate.categories.ctaCSR',
  },
  {
    icon: DollarSign,
    titleKey: 'collaborate.categories.bfsi',
    descriptionKey: 'collaborate.categories.bfsiDesc',
    ctaKey: 'collaborate.categories.ctaBFSI',
  },
  {
    icon: Building2,
    titleKey: 'collaborate.categories.governance',
    descriptionKey: 'collaborate.categories.governanceDesc',
    ctaKey: 'collaborate.categories.ctaGovernance',
  },
  {
    icon: Microscope,
    titleKey: 'collaborate.categories.labs',
    descriptionKey: 'collaborate.categories.labsDesc',
    ctaKey: 'collaborate.categories.ctaLabs',
  },
]

export default function Collaborate() {
  const { t } = useLanguage()
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    collaborationType: '',
    message: '',
  })
  const [inquirySubmitted, setInquirySubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Collaborate — MAHA AI'
  }, [])

  const handleInquiryChange = (e) => {
    const { name, value } = e.target
    setInquiryForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    // Just show success for now
    setInquirySubmitted(true)
    setInquiryForm({ name: '', email: '', collaborationType: '', message: '' })
    setTimeout(() => setInquirySubmitted(false), 3000)
  }

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={collaborateBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/75" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              {t('collaborate.heroTitle')}
            </h1>
            <p className="text-lg text-white leading-relaxed max-w-2xl mx-auto">
              {t('collaborate.heroDescription')}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Collaboration Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">
              {t('collaborate.heading')}
            </h2>
            <p className="text-muted mt-4">
              {t('collaborate.subtext')}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collaborationCategories.map((category, idx) => (
              <ScrollReveal key={category.titleKey} delay={idx * 100}>
                <div className="bg-sky/10 border border-border rounded-xl p-8 hover:bg-sky/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  <category.icon size={40} className="text-teal mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {formatAmpersand(t(category.titleKey))}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                    {t(category.descriptionKey)}
                  </p>
                  <Link
                    to="/contact"
                    className="text-teal font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    {t(category.ctaKey)} <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Inquiry Section */}
      <section className="py-20 bg-sky">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">
              Let's Discuss Your Collaboration
            </h2>
            <p className="text-muted mt-4">
              Fill out the form below and we'll get back to you within 2-3 business days
            </p>
          </ScrollReveal>

          {inquirySubmitted ? (
            <div className="bg-white rounded-xl p-8 border border-teal text-center">
              <p className="text-teal font-semibold mb-2">✓ Thank you!</p>
              <p className="text-muted">We've received your inquiry and will be in touch soon.</p>
            </div>
          ) : (
            <form
              onSubmit={handleInquirySubmit}
              className="bg-white rounded-xl p-8 border border-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={inquiryForm.name}
                    onChange={handleInquiryChange}
                    className="w-full px-4 py-3 rounded-md border-2 border-border focus:border-teal focus:outline-none bg-white transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={inquiryForm.email}
                    onChange={handleInquiryChange}
                    className="w-full px-4 py-3 rounded-md border-2 border-border focus:border-teal focus:outline-none bg-white transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Collaboration Type */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-navy mb-2">
                  Collaboration Type
                </label>
                <select
                  name="collaborationType"
                  value={inquiryForm.collaborationType}
                  onChange={handleInquiryChange}
                  className="w-full px-4 py-3 rounded-md border-2 border-border focus:border-teal focus:outline-none bg-white transition-colors"
                >
                  <option value="">Select a category</option>
                  {collaborationCategories.map((cat) => (
                    <option key={cat.title} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-navy mb-2">
                  Tell us about your collaboration idea
                </label>
                <textarea
                  name="message"
                  value={inquiryForm.message}
                  onChange={handleInquiryChange}
                  rows="5"
                  className="w-full px-4 py-3 rounded-md border-2 border-border focus:border-teal focus:outline-none bg-white transition-colors resize-none"
                  placeholder="Describe your collaboration interests..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-navy hover:bg-navy-light text-white py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                Send Inquiry →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Section 4: Ecosystem Logos */}
      <section className="py-12 bg-white border-y border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-muted font-semibold">
              Our Collaborative Network Includes
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Academic Institution',
              'Research Lab',
              'CSR Foundation',
              'Government Body',
              'Tech Startup',
              'Think Tank',
            ].map((label) => (
              <div
                key={label}
                className="bg-offwhite rounded-lg h-20 flex items-center justify-center text-muted text-xs font-medium text-center px-2"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold mb-4">
              Ready to Make an Impact Together?
            </h2>
            <p className="text-gray-200 mb-8">
              Let's build responsible AI for Maharashtra's future
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
              >
                Get in Touch
              </Link>
              <Link
                to="/research"
                className="border-2 border-white text-white hover:bg-white hover:text-navy px-8 py-3 rounded-md font-semibold transition-all duration-200 inline-block"
              >
                Explore Research
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
