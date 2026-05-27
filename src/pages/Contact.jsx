import { useEffect, useState } from 'react'
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import contactBanner from '../contact-banner.png'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    type: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [selectedCollaborationType, setSelectedCollaborationType] = useState('')
  const [expandedFAQ, setExpandedFAQ] = useState(null)

  useEffect(() => {
    document.title = 'Contact — MAHA AI'
  }, [])

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!form.type) newErrors.type = 'Type is required'
    if (!form.subject) newErrors.subject = 'Subject is required'
    if (!form.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (form.message.trim().length < 50) {
      newErrors.message = 'Message must be at least 50 characters'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      setForm({
        name: '',
        email: '',
        organisation: '',
        type: '',
        subject: '',
        message: '',
      })
    } else {
      setErrors(newErrors)
    }
  }

  const collaborationTypes = [
    'NGO / CSR Partner',
    'Academic / Research',
    'Government / Institution',
  ]

  const faqItems = [
    {
      question: 'Is MAHA AI a government organisation?',
      answer:
        'No, we are an independent public-interest NGO. We are not affiliated with any political party, government body, or regulatory authority. However, we work closely with government institutions and public bodies as collaborative partners.',
    },
    {
      question: 'How can my institution collaborate with MAHA AI?',
      answer:
        'We welcome academic, CSR, BFSI, and institutional partnerships. You can explore collaboration opportunities through our Collaborate page, or reach out directly using this contact form. We can discuss research partnerships, capacity building, pilot frameworks, or ecosystem collaboration.',
    },
    {
      question: 'Do you offer internships or volunteer opportunities?',
      answer:
        'Yes, we welcome researchers, students, and professionals interested in AI, governance, and public policy. We regularly offer internship and volunteer opportunities. Please mention your interest in the contact form or reach out directly.',
    },
    {
      question: 'Are your research reports publicly available?',
      answer:
        'Most of our whitepapers, frameworks, and research reports are open-access and available through our Research section. Some reports may have restricted access pending publication. Contact us for more information about specific reports.',
    },
    {
      question: 'How do I submit a public-interest AI use case?',
      answer:
        'Use the contact form above and select "Use Case Submission" as the subject. Describe your challenge, the public-interest problem it solves, and the population it benefits. We review all submissions and may reach out for further discussion.',
    },
  ]

  if (submitted) {
    return (
      <div className="w-full">
        {/* Hero */}
        <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
          <img
            src={contactBanner}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover object-center scale-110"
          />
          <div className="absolute inset-0 bg-navy/80" aria-hidden />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
            <CheckCircle size={64} className="text-teal mx-auto mb-6" />
            <h1 className="font-serif text-5xl font-bold mb-4">
              Message Sent!
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Thank you for reaching out. We'll respond within 2-3 business days.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              Send Another Message
            </button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={contactBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Get In Touch
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Whether you're a researcher, institution, CSR partner, or citizen — we'd love to connect and discuss how we can work together.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Two-Column Layout */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column: Contact Info */}
            <ScrollReveal delay={0}>
              <div>
                <h2 className="font-serif text-3xl font-bold text-navy mb-8">Contact Info</h2>

                {/* Contact Cards */}
                <div className="space-y-6 mb-12">
                  {[
                    {
                      icon: Mail,
                      label: 'Email',
                      value: 'help@mahaai.in',
                    },
                    {
                      icon: MapPin,
                      label: 'Location',
                      value: 'Fort, Mumbai, India',
                    },
                    {
                      icon: Phone,
                      label: 'Phone',
                      value: '+91 9223377999',
                    },
                    {
                      icon: Clock,
                      label: 'Response Time',
                      value: 'Within 2-3 business days',
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 p-6 bg-offwhite rounded-xl border border-border"
                    >
                      <item.icon size={24} className="text-teal flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-navy mb-1">{item.label}</p>
                        <p className="text-muted text-sm">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Collaboration Type Pills */}
                <div>
                  <p className="text-sm font-semibold text-navy mb-4">Collaboration Type</p>
                  <div className="flex flex-wrap gap-3">
                    {collaborationTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setSelectedCollaborationType(type)
                          setForm((prev) => ({ ...prev, type }))
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedCollaborationType === type
                            ? 'bg-navy text-white'
                            : 'border-2 border-teal text-teal hover:bg-teal hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Contact Form */}
            <ScrollReveal delay={100}>
              <form onSubmit={handleSubmit}>
                <h2 className="font-serif text-3xl font-bold text-navy mb-8">Send us a Message</h2>

                {/* Full Name */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleFormChange}
                    className={`w-full px-4 py-3 rounded-md border-2 transition-colors ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-border focus:border-teal'
                    } focus:outline-none bg-white`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    className={`w-full px-4 py-3 rounded-md border-2 transition-colors ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-border focus:border-teal'
                    } focus:outline-none bg-white`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Organisation */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Organisation / Institution
                  </label>
                  <input
                    type="text"
                    name="organisation"
                    value={form.organisation}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-md border-2 border-border focus:border-teal focus:outline-none bg-white transition-colors"
                    placeholder="Your organisation"
                  />
                </div>

                {/* Type */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">Type *</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleFormChange}
                    className={`w-full px-4 py-3 rounded-md border-2 transition-colors ${
                      errors.type
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-border focus:border-teal'
                    } focus:outline-none bg-white`}
                  >
                    <option value="">Select your type</option>
                    <option value="Individual">Individual</option>
                    <option value="NGO / CSR">NGO / CSR</option>
                    <option value="Academic / Research">Academic / Research</option>
                    <option value="BFSI / Industry">BFSI / Industry</option>
                    <option value="Government">Government</option>
                    <option value="Startup">Startup</option>
                    <option value="Media">Media</option>
                  </select>
                  {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type}</p>}
                </div>

                {/* Subject */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleFormChange}
                    className={`w-full px-4 py-3 rounded-md border-2 transition-colors ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-border focus:border-teal'
                    } focus:outline-none bg-white`}
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Research Collaboration">Research Collaboration</option>
                    <option value="CSR Partnership">CSR Partnership</option>
                    <option value="Academic Tie-up">Academic Tie-up</option>
                    <option value="Event / Workshop">Event / Workshop</option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Use Case Submission">Use Case Submission</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-navy mb-2">
                    Message (min 50 characters) *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleFormChange}
                    rows="6"
                    className={`w-full px-4 py-3 rounded-md border-2 transition-colors resize-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-border focus:border-teal'
                    } focus:outline-none bg-white`}
                    placeholder="Tell us more about your inquiry..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                  <p className="text-xs text-muted mt-2">
                    {form.message.length} characters
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-navy-light text-white py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  Send Message →
                </button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 3: Map Placeholder */}
      <section className="py-12 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-sky border-2 border-blue-100 rounded-xl h-64 flex items-center justify-center flex-col gap-4">
              <MapPin size={48} className="text-navy opacity-50" />
              <p className="text-navy font-semibold text-center">
                Fort, Mumbai — MAHA AI Initiative Office
              </p>
              <p className="text-muted text-sm">Map integration coming soon</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: FAQ Accordion */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">Frequently Asked Questions</h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() =>
                      setExpandedFAQ(expandedFAQ === idx ? null : idx)
                    }
                    className="w-full px-8 py-6 flex items-center justify-between bg-white hover:bg-offwhite transition-colors"
                  >
                    <p className="font-semibold text-navy text-left">
                      {item.question}
                    </p>
                    {expandedFAQ === idx ? (
                      <ChevronUp size={24} className="text-teal flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown size={24} className="text-teal flex-shrink-0 ml-4" />
                    )}
                  </button>
                  {expandedFAQ === idx && (
                    <div className="px-8 py-6 bg-offwhite border-t border-border">
                      <p className="text-muted leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
