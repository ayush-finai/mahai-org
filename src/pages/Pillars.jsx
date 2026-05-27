import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  ArrowRight,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import pillarBanner from '../pillar-banner.png'
import { formatAmpersand } from '../utils/SimpleAmpersand'
import responsibleGovernance from '../responsible-governance.png'
import financeAI from '../fianance-ai.png'
import publicInnovation from '../public-innovation.png'
import capacityBuilding from '../capacity-buliding.png'
import collaborative from '../collabrative.png'

const pillarsData = [
  {
    num: '01',
    title: 'Responsible AI & Governance',
    description:
      'Building ethical frameworks, governance models, and institutional guidelines for public AI systems. We work with institutions to ensure AI decisions are explainable, auditable, and aligned with citizen welfare.',
    focusAreas: [
      'AI governance frameworks',
      'Explainability standards',
      'Institutional accountability',
      'DPDP & regulatory compliance',
    ],
    image: responsibleGovernance,
  },
  {
    num: '02',
    title: 'Financial & Welfare Intelligence',
    description:
      'Creating AI models for financial inclusion, welfare targeting, and economic empowerment. Our research identifies underserved populations and designs intelligent systems for efficient resource allocation.',
    focusAreas: [
      'Credit accessibility models',
      'Welfare beneficiary analytics',
      'Financial inclusion frameworks',
      'Economic vulnerability assessment',
    ],
    image: financeAI,
  },
  {
    num: '03',
    title: 'Public Innovation & Research',
    description:
      'Advancing public-interest AI research through whitepapers, pilot frameworks, and district studies. We produce evidence-driven insights that inform policy and institutional practice.',
    focusAreas: [
      'Research frameworks',
      'District-level studies',
      'Policy whitepapers',
      'Open problems identification',
    ],
    image: publicInnovation,
  },
  {
    num: '04',
    title: 'AI Capacity Building',
    description:
      'Supporting institutional AI readiness through training, awareness, and skill development. We help public bodies, CSRs, and community organizations understand and implement responsible AI.',
    focusAreas: [
      'Institutional training programs',
      'Curriculum development',
      'AI literacy for citizens',
      'Organizational readiness',
    ],
    image: capacityBuilding,
  },
  {
    num: '05',
    title: 'Collaborative Ecosystem',
    description:
      'Fostering cross-sector partnerships across academia, civil society, BFSI, industry, and government. Our ecosystem model enables collective innovation and shared learning.',
    focusAreas: [
      'Academic partnerships',
      'CSR collaborations',
      'Institutional networks',
      'Community engagement',
    ],
    image: collaborative,
  },
]

export default function Pillars() {
  useEffect(() => {
    document.title = 'Pillars — MAHA AI'
  }, [])

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={pillarBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Five Institutional Pillars of MAHA AI
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Our work is organized around five institutional pillars that define our approach to responsible AI, governance, and public innovation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Pillar Sections */}
      {pillarsData.map((pillar, idx) => {
        const isEven = idx % 2 === 0
        return (
          <section
            key={pillar.num}
            className={`py-20 ${idx % 2 === 0 ? 'bg-white' : 'bg-offwhite'}`}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <ScrollReveal delay={0}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:[direction:rtl]'
                  }`}
                >
                  {/* Text Content */}
                  <div className={isEven ? '' : 'lg:[direction:ltr]'}>
                    <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-2">
                      Pillar {pillar.num}
                    </div>
                    <h2 className="font-serif text-4xl font-bold text-navy mb-6">
                      {formatAmpersand(pillar.title)}
                    </h2>
                    <p className="text-base text-[#1A1F2E] leading-relaxed mb-8">
                      {pillar.description}
                    </p>

                    {/* Focus Areas */}
                    <div className="mb-8">
                      <p className="font-semibold text-navy mb-4">Focus Areas</p>
                      <ul className="space-y-3">
                        {pillar.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-3">
                            <Check size={20} className="text-teal flex-shrink-0 mt-0.5" />
                            <span className="text-muted text-sm">{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/collaborate"
                      className="text-teal font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Explore Collaboration <ArrowRight size={18} />
                    </Link>
                  </div>

                  {/* Pillar Visual */}
                  <div className={isEven ? '' : 'lg:[direction:ltr]'}>
                    <ScrollReveal delay={200}>
                      <div className="flex justify-center lg:justify-end">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          className="w-full h-auto max-w-sm rounded-lg shadow-lg object-cover"
                        />
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        )
      })}

      {/* Summary Section */}
      <section className="py-20 bg-sky">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">
              Working Across All Five Pillars
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={100} className="bg-white rounded-xl p-8 border border-border">
              <h3 className="font-serif text-xl font-semibold text-navy mb-4">
                Integrated Approach
              </h3>
              <p className="text-muted leading-relaxed">
                Our pillars are not siloed — they work together. Research informs governance frameworks, capacity building supports institutional adoption, and our collaborative ecosystem enables all pillars to function at scale.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200} className="bg-white rounded-xl p-8 border border-border">
              <h3 className="font-serif text-xl font-semibold text-navy mb-4">
                Cross-Sector Collaboration
              </h3>
              <p className="text-muted leading-relaxed">
                Each pillar benefits from partnerships with academia, civil society, BFSI institutions, and government bodies. This collaborative model ensures our work stays grounded in real needs and institutional context.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold mb-4">
              Which Pillar Aligns With Your Work?
            </h2>
            <p className="text-gray-200 mb-8">
              Explore how MAHA AI can collaborate with your institution
            </p>
            <Link
              to="/collaborate"
              className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Explore Collaboration →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
