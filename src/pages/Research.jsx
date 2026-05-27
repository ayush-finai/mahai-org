import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import researchBanner from '../research-banner.png'

const researchData = [
  {
    id: 1,
    category: 'Whitepaper',
    date: 'Nov 2024',
    title: 'Financial Inclusion Intelligence: AI Models for Unbanked Maharashtra',
    description:
      'A comprehensive framework for using AI to identify unbanked populations, assess credit readiness, and design inclusive financial products for rural Maharashtra.',
    tags: ['Financial Inclusion', 'AI Models', 'Rural Development'],
  },
  {
    id: 2,
    category: 'District Study',
    date: 'Oct 2024',
    title: 'Vulnerability Index: Nashik District AI Pilot Report 2024',
    description:
      'District-level vulnerability analysis using AI models to identify populations most affected by poverty, health crises, and economic inequality.',
    tags: ['District Study', 'Vulnerability Index', 'Social Targeting'],
  },
  {
    id: 3,
    category: 'Pilot Framework',
    date: 'Sep 2024',
    title: 'Grievance Redressal AI: A Governance Pilot Framework',
    description:
      'Framework for intelligent grievance routing and prioritization in municipal governance using machine learning models.',
    tags: ['Governance AI', 'Grievance Systems', 'Public Service'],
  },
  {
    id: 4,
    category: 'Policy Study',
    date: 'Aug 2024',
    title: 'DPDP Act Compliance Framework for Public AI Systems',
    description:
      'Guidelines for ensuring that public sector AI systems comply with India\'s Digital Personal Data Protection Act and citizen privacy principles.',
    tags: ['DPDP Compliance', 'Privacy', 'AI Policy'],
  },
  {
    id: 5,
    category: 'Problem Statement',
    date: 'Jul 2024',
    title: 'Open Problems in Welfare Analytics for Rural Maharashtra',
    description:
      'A research agenda exploring unsolved challenges in using AI for welfare program targeting, beneficiary identification, and outcomes measurement.',
    tags: ['Welfare Analytics', 'Research Agenda', 'Open Problems'],
  },
  {
    id: 6,
    category: 'District Study',
    date: 'Jun 2024',
    title: 'Digital Fraud Patterns: Pune Urban Study 2024',
    description:
      'Analysis of digital fraud patterns affecting urban populations, with AI-driven recommendations for citizen awareness and protective measures.',
    tags: ['Fraud Detection', 'Urban Study', 'Citizen Safety'],
  },
]

const categories = ['All', 'Whitepapers', 'District Studies', 'Pilot Frameworks', 'Policy Studies', 'Problem Statements']

export default function Research() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    document.title = 'Research — MAHA AI'
  }, [])

  const filteredResearch =
    selectedCategory === 'All'
      ? researchData
      : researchData.filter((r) => {
          const categoryMap = {
            Whitepapers: 'Whitepaper',
            'District Studies': 'District Study',
            'Pilot Frameworks': 'Pilot Framework',
            'Policy Studies': 'Policy Study',
            'Problem Statements': 'Problem Statement',
          }
          return r.category === categoryMap[selectedCategory]
        })

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Whitepaper':
        return { bg: 'bg-navy', text: 'text-navy' }
      case 'District Study':
        return { bg: 'bg-teal', text: 'text-teal' }
      case 'Pilot Framework':
        return { bg: 'bg-blue-500', text: 'text-blue-500' }
      case 'Policy Study':
        return { bg: 'bg-purple-500', text: 'text-purple-500' }
      case 'Problem Statement':
        return { bg: 'bg-amber-500', text: 'text-amber-500' }
      default:
        return { bg: 'bg-navy', text: 'text-navy' }
    }
  }

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={researchBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              Knowledge & Insights
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Research, Whitepapers & Public Innovation
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Evidence-driven frameworks, district studies, and AI pilot research for governance and public good across Maharashtra.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Filter Tabs */}
      <section className="py-12 bg-white border-b border-border sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 text-sm whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-navy text-white'
                    : 'bg-offwhite text-navy border-2 border-border hover:border-navy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Research */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0}>
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-8">
              Featured Research
            </div>
            <div className="bg-white border-2 border-navy rounded-xl overflow-hidden hover:shadow-lg transition-all">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left: Navy side */}
                <div className="bg-navy text-white p-12 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-teal uppercase tracking-widest mb-4 block">
                      Whitepaper
                    </span>
                    <h3 className="font-serif text-2xl font-bold mb-6">
                      Responsible AI Adoption Framework for Maharashtra's Public Institutions
                    </h3>
                    <p className="text-gray-200 leading-relaxed text-sm mb-6">
                      A comprehensive governance framework for public institutions adopting AI, with guidelines on explainability, accountability, citizen engagement, and DPDP compliance.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-3">Prepared by: MAHA AI Research Team</p>
                    <p className="text-xs text-gray-400">December 2024</p>
                  </div>
                </div>

                {/* Right: White side */}
                <div className="bg-offwhite p-12 flex flex-col justify-between">
                  <div>
                    <p className="text-muted text-sm leading-relaxed mb-6">
                      This framework serves as a practical guide for Maharashtra's government institutions, CSR organizations, and public bodies seeking to adopt AI responsibly. It covers governance structures, explainability requirements, citizen feedback mechanisms, and alignment with India's regulatory landscape.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="bg-sky text-teal px-3 py-1 rounded-full text-xs font-medium">
                        AI Governance
                      </span>
                      <span className="bg-sky text-teal px-3 py-1 rounded-full text-xs font-medium">
                        Public Sector
                      </span>
                      <span className="bg-sky text-teal px-3 py-1 rounded-full text-xs font-medium">
                        Framework
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="text-teal font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all group"
                  >
                    Read Whitepaper <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: Research Cards Grid */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-navy">All Research</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResearch.map((research, idx) => {
              const colors = getCategoryColor(research.category)
              return (
                <ScrollReveal key={research.id} delay={idx * 100}>
                  <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                    {/* Top colored bar */}
                    <div className={`${colors.bg} h-1`} />

                    {/* Content */}
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-xs font-semibold ${colors.text} uppercase tracking-widest`}>
                          {research.category}
                        </span>
                        <span className="text-xs font-medium text-muted">{research.date}</span>
                      </div>

                      <h3 className="font-serif text-lg font-semibold text-navy mb-4 flex-1">
                        {research.title}
                      </h3>

                      <p className="text-muted text-sm leading-relaxed mb-6">
                        {research.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                        {research.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-sky text-teal px-3 py-1 rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        to="/contact"
                        className="text-teal font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                      >
                        Read More <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          {filteredResearch.length === 0 && (
            <div className="text-center py-12">
              <BookOpen size={48} className="text-muted mx-auto mb-4 opacity-50" />
              <p className="text-muted">No research found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold mb-4">Interested in Research Collaboration?</h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              We welcome academic partnerships, research collaborations, and institutional tie-ups
            </p>
            <Link
              to="/collaborate"
              className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Explore Collaborations →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
