import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Heart,
  DollarSign,
  Shield,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Zap,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import useCasesBanner from '../use-cases-banner.png'

const useCasesData = [
  {
    id: 1,
    category: 'Governance',
    icon: Building2,
    title: 'AI-Assisted Grievance Redressal',
    description: 'Intelligent routing and prioritization of citizen grievances to the right department, reducing resolution time and improving accountability.',
    impact: 'Faster response, better accountability',
    status: 'Pilot Framework',
  },
  {
    id: 2,
    category: 'Governance',
    icon: TrendingUp,
    title: 'Transparency Intelligence Dashboard',
    description: 'Public fund tracking and anomaly detection systems for enhanced government spending visibility.',
    impact: 'Increased transparency, reduced fraud',
    status: 'Framework',
  },
  {
    id: 3,
    category: 'Governance',
    icon: Building2,
    title: 'Policy Impact Simulation',
    description: 'AI models to predict impact of proposed policies before implementation.',
    impact: 'Evidence-based policymaking',
    status: 'Research',
  },
  {
    id: 4,
    category: 'Welfare',
    icon: Heart,
    title: 'Welfare Beneficiary Analytics',
    description: 'Identifying underserved populations for targeted welfare scheme allocation.',
    impact: 'Better targeting, improved coverage',
    status: 'Pilot Framework',
  },
  {
    id: 5,
    category: 'Welfare',
    icon: AlertTriangle,
    title: 'Vulnerability Index Mapping',
    description: 'District-level vulnerability scoring for targeted social intervention programs.',
    impact: 'Precision targeting of vulnerable groups',
    status: 'Pilot Framework',
  },
  {
    id: 6,
    category: 'Welfare',
    icon: Heart,
    title: 'Nutrition & Health Surveillance',
    description: 'Early warning systems for malnutrition hotspots using AI-driven health data analysis.',
    impact: 'Early intervention, lives saved',
    status: 'Framework',
  },
  {
    id: 7,
    category: 'Financial Inclusion',
    icon: DollarSign,
    title: 'Credit Accessibility Intelligence',
    description: 'AI models assessing financial readiness of unbanked citizens for credit access.',
    impact: 'Financial inclusion for underbanked',
    status: 'Research',
  },
  {
    id: 8,
    category: 'Financial Inclusion',
    icon: TrendingUp,
    title: 'SIP & Micro-Investment Awareness',
    description: 'AI tools for financial literacy and micro-investment education programs.',
    impact: 'Democratized investment access',
    status: 'Framework',
  },
  {
    id: 9,
    category: 'Financial Inclusion',
    icon: Shield,
    title: 'Insurance Gap Analysis',
    description: 'Identifying underinsured rural populations for targeted insurance scheme enrollment.',
    impact: 'Risk protection for vulnerable segments',
    status: 'Research',
  },
  {
    id: 10,
    category: 'Citizen Protection',
    icon: Shield,
    title: 'Digital Fraud Awareness System',
    description: 'Real-time fraud pattern education and citizen alerts for digital safety.',
    impact: 'Reduced fraud victimization',
    status: 'Pilot Framework',
  },
  {
    id: 11,
    category: 'Citizen Protection',
    icon: AlertTriangle,
    title: 'Cyber Safety Intelligence',
    description: 'Community-level cyber threat awareness systems and digital safety programs.',
    impact: 'Community cyber resilience',
    status: 'Framework',
  },
  {
    id: 12,
    category: 'Citizen Protection',
    icon: Shield,
    title: 'Scam Detection Education',
    description: 'AI-powered tools to identify and report digital scams with citizen education.',
    impact: 'Citizen empowerment against scams',
    status: 'Pilot Framework',
  },
]

const categories = [
  'All',
  'Governance',
  'Welfare',
  'Financial Inclusion',
  'Citizen Protection',
]

export default function UseCases() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    document.title = 'Use Cases — MAHA AI'
  }, [])

  const filteredCases =
    selectedCategory === 'All'
      ? useCasesData
      : useCasesData.filter((c) => c.category === selectedCategory)

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Governance':
        return 'bg-navy'
      case 'Welfare':
        return 'bg-teal'
      case 'Financial Inclusion':
        return 'bg-blue-500'
      case 'Citizen Protection':
        return 'bg-amber-500'
      default:
        return 'bg-navy'
    }
  }

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={useCasesBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              AI in Action
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Use Cases for Public Good
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Exploring how AI can solve real challenges in governance, welfare, financial inclusion, and citizen protection across Maharashtra.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Filter Tabs */}
      <section className="py-12 bg-offwhite border-b border-border sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto sm:overflow-visible sm:flex-wrap flex-nowrap pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 text-sm ${
                  selectedCategory === category
                    ? 'bg-navy text-white'
                    : 'bg-white text-navy border-2 border-border hover:border-navy'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Use Case Cards Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((useCase, idx) => (
              <ScrollReveal key={useCase.id} delay={idx * 100}>
                <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  {/* Top colored strip */}
                  <div className={`${getCategoryColor(useCase.category)} h-1`} />

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-xs font-semibold text-white bg-navy px-3 py-1 rounded-full">
                        {useCase.category}
                      </span>
                      <span className="text-xs font-medium text-muted bg-offwhite px-3 py-1 rounded-full">
                        {useCase.status}
                      </span>
                    </div>

                    <div className="mb-4">
                      <useCase.icon size={32} className="text-teal" />
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                      {useCase.title}
                    </h3>

                    <p className="text-muted text-sm leading-relaxed mb-6">
                      {useCase.description}
                    </p>

                    {/* Impact line */}
                    <div className="flex items-center gap-2 text-sm font-medium text-teal mb-6 mt-auto">
                      <Zap size={16} />
                      {useCase.impact}
                    </div>

                    <Link
                      to="/contact"
                      className="text-teal font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all group"
                    >
                      Learn More <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted">No use cases found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Section 4: CTA */}
      <section className="py-16 bg-sky">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold text-navy mb-4">
              Have a Public-Interest AI Use Case?
            </h2>
            <p className="text-muted mb-8 max-w-2xl mx-auto">
              We're always looking for new public-interest problems that AI can help solve. If you have an idea or challenge, we'd love to hear from you.
            </p>
            <Link
              to="/contact"
              className="bg-navy hover:bg-navy-light text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Submit a Use Case →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
