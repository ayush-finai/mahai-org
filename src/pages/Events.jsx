import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import eventBanner from '../event-banner.png'
import { formatAmpersand } from '../utils/SimpleAmpersand'

const upcomingEvents = [
  {
    id: 1,
    date: { day: 15, month: 'JAN' },
    type: 'Workshop',
    title: 'Explainable AI for Government Officials',
    description:
      'A hands-on workshop for municipal administrators on understanding and deploying explainable AI systems for civic governance.',
    location: 'Pune, Maharashtra',
  },
  {
    id: 2,
    date: { day: 22, month: 'JAN' },
    type: 'Roundtable',
    title: 'DPDP Compliance & Public AI: A Industry Dialogue',
    description:
      'Institutional dialogue with BFSI leaders, government officials, and researchers on navigating DPDP compliance for public AI systems.',
    location: 'Mumbai, Maharashtra',
  },
  {
    id: 3,
    date: { day: 28, month: 'FEB' },
    type: 'Youth Program',
    title: 'AI for Social Good: A Student Innovation Challenge',
    description:
      'An open call for students to propose public-interest AI use cases. Winners receive mentorship and funding for prototypes.',
    location: 'Online & Pune',
  },
]

const pastEvents = [
  {
    id: 4,
    date: { day: 10, month: 'DEC', year: 2024 },
    type: 'Dialogue',
    title: 'Governance AI Pilot Frameworks: Learnings & Next Steps',
    description: 'Key findings from our governance AI pilots across Maharashtra.',
    location: 'Pune, Maharashtra',
  },
  {
    id: 5,
    date: { day: 5, month: 'NOV', year: 2024 },
    type: 'Workshop',
    title: 'Financial Inclusion & AI: A District Study Presentation',
    description: 'Findings from our Nashik district vulnerability assessment pilot.',
    location: 'Nashik, Maharashtra',
  },
]

export default function Events() {
  useEffect(() => {
    document.title = 'Events — MAHA AI'
  }, [])

  const getTypeColor = (type) => {
    switch (type) {
      case 'Workshop':
        return 'bg-navy text-white'
      case 'Dialogue':
        return 'bg-teal text-white'
      case 'Roundtable':
        return 'bg-blue-500 text-white'
      case 'Youth Program':
        return 'bg-amber-500 text-white'
      default:
        return 'bg-navy text-white'
    }
  }

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={eventBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              {formatAmpersand('Workshops, Dialogues & Public Innovation Events')}
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Join us for conversations, learning sessions, and innovation challenges across Maharashtra.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Upcoming Events */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              Coming Up
            </div>
            <h2 className="font-serif text-4xl font-bold text-navy">Upcoming Events</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, idx) => (
              <ScrollReveal key={event.id} delay={idx * 100}>
                <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  {/* Date Badge */}
                  <div className="bg-navy text-white p-6 flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold font-serif">
                        {event.date.day}
                      </div>
                      <div className="text-xs uppercase tracking-widest font-semibold">
                        {event.date.month}
                      </div>
                    </div>
                    <div className="h-12 w-0.5 bg-gray-600"></div>
                    <span className={`px-4 py-2 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                      {event.type}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                      {formatAmpersand(event.title)}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                      {event.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-muted text-sm mb-6">
                      <MapPin size={16} />
                      {event.location}
                    </div>

                    {/* Register Button */}
                    <button className="bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center gap-2 justify-center w-full">
                      Register <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Past Events */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">Past Events</h2>
            <p className="text-muted mt-2">
              Explore recordings and insights from our completed events
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pastEvents.map((event, idx) => (
              <ScrollReveal key={event.id} delay={idx * 100}>
                <div className="bg-white border border-border rounded-xl overflow-hidden p-8 opacity-75 hover:opacity-100 transition-opacity">
                  {/* Badge */}
                  <div className="inline-block bg-gray-300 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                    Completed
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-2 text-muted text-sm mb-4">
                    <Calendar size={16} />
                    {event.date.day} {event.date.month}
                    {event.date.year && ` ${event.date.year}`}
                  </div>

                  {/* Event Type */}
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${getTypeColor(
                      event.type
                    )}`}
                  >
                    {event.type}
                  </span>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {formatAmpersand(event.title)}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-muted text-sm">
                    <MapPin size={16} />
                    {event.location}
                  </div>

                  {/* View Resources Link */}
                  <Link
                    to="/contact"
                    className="text-teal font-semibold text-sm mt-6 inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    View Resources <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold mb-4">
              Want to Host or Partner on an Event?
            </h2>
            <p className="text-gray-200 mb-8">
              We're open to institutional partnerships for workshops, dialogues, and public events
            </p>
            <Link
              to="/contact"
              className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Get in Touch →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
