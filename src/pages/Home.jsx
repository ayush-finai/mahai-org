import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Users,
  Shield,
  Eye,
  Lock,
  Globe,
  Brain,
  BarChart3,
  Heart,
  BookOpen,
  ArrowRight,
  Zap,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const indiaAiLogo = new URL('../india-ai-logo.png', import.meta.url).href

export default function Home() {
  useEffect(() => {
    document.title = 'Home — MAHA AI'
  }, [])

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-screen relative overflow-hidden pt-20 pb-16 flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${indiaAiLogo}")` }}
          role="img"
          aria-label="India AI initiative"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/25"
          aria-hidden
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side: Text content */}
            <div>
              <div
                className="text-xs uppercase tracking-[0.2em] text-white font-semibold animate-fade-up"
                style={{ animationDelay: '0ms' }}
              >
                A Public-Interest NGO
              </div>

              <h1
                className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mt-4 animate-fade-up"
                style={{ animationDelay: '150ms' }}
              >
                Building Responsible AI Infrastructure for Public Good
              </h1>

              <p
                className="text-lg text-white leading-relaxed mt-6 animate-fade-up"
                style={{ animationDelay: '300ms' }}
              >
                MAHA AI is a collaborative NGO initiative focused on advancing responsible, explainable, and citizen-centric AI for governance, welfare, research, financial inclusion, and public innovation across Maharashtra.
              </p>

              <div
                className="flex flex-col sm:flex-row gap-4 mt-8 animate-fade-up"
                style={{ animationDelay: '450ms' }}
              >
                <Link
                  to="/about"
                  className="bg-white/20 hover:bg-white/30 border border-white text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center gap-2 justify-center"
                >
                  Explore Initiative
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/research"
                  className="border-2 border-white text-white hover:bg-white/20 px-8 py-3 rounded-md font-semibold transition-all duration-200 inline-flex items-center gap-2 justify-center"
                >
                  Research & Pilots
                </Link>
              </div>
            </div>

            {/* Right side: Stats cards */}
            <div
              className="grid grid-cols-2 gap-4 animate-fade-up"
              style={{ animationDelay: '200ms' }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/25">
                <div className="text-3xl font-bold text-white font-serif mb-2">100+</div>
                <div className="text-sm font-medium text-white">Ecosystem Stakeholders</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/25">
                <div className="text-3xl font-bold text-white font-serif mb-2">25+</div>
                <div className="text-sm font-medium text-white">Research Frameworks</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/25">
                <div className="text-3xl font-bold text-white font-serif mb-2">50K+</div>
                <div className="text-sm font-medium text-white">Citizens Reached</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/25">
                <div className="text-3xl font-bold text-white font-serif mb-2">10+</div>
                <div className="text-sm font-medium text-white">AI Themes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="py-12 bg-offwhite border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-muted font-semibold">
              In Collaboration With
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'IIT Partner',
              'University',
              'BFSI Institute',
              'CSR Ecosystem',
              'Research Lab',
              'Think Tank',
            ].map((label) => (
              <div
                key={label}
                className="bg-gray-100 rounded-lg h-16 flex items-center justify-center text-muted text-sm font-medium text-center px-2"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: About Strip */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
                  Who We Are
                </div>
                <h2 className="font-serif text-4xl font-bold text-navy mb-6">Who We Are</h2>
                <p className="text-base text-[#1A1F2E] leading-relaxed mb-4">
                  MAHA AI emerged from a recognition that Artificial Intelligence in India's public systems must be transparent, explainable, and deeply rooted in citizen welfare. We are not a regulatory body—we are catalysts for responsible innovation.
                </p>
                <p className="text-base text-[#1A1F2E] leading-relaxed">
                  Our work spans five institutional pillars: Responsible AI governance, welfare intelligence systems, public-interest research, capacity building, and an inclusive collaborative ecosystem. We partner with academia, civil society, BFSI institutions, and government-adjacent bodies.
                </p>
              </div>

              {/* Right: Values */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: 'Responsible Innovation' },
                  { icon: Users, label: 'Citizen-Centric' },
                  { icon: Eye, label: 'Ethical Awareness' },
                  { icon: Lock, label: 'Privacy-Conscious' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="bg-sky rounded-xl p-6 border border-blue-100 text-center"
                  >
                    <Icon size={32} className="text-teal mx-auto mb-3" />
                    <p className="font-semibold text-navy text-sm">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: 5 Pillars Preview */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0}>
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold text-navy">Our Five Pillars</h2>
              <p className="text-muted mt-4 max-w-2xl mx-auto">
                MAHA AI is built on five institutional pillars that define our approach to responsible AI
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Responsible AI & Governance',
                desc: 'Ethical frameworks for public AI systems',
                icon: Building2,
              },
              {
                num: '02',
                title: 'Financial & Welfare Intelligence',
                desc: 'AI models for economic inclusion',
                icon: BarChart3,
              },
              {
                num: '03',
                title: 'Public Innovation & Research',
                desc: 'Evidence-driven public-interest research',
                icon: BookOpen,
              },
              {
                num: '04',
                title: 'AI Capacity Building',
                desc: 'Institutional AI readiness programs',
                icon: Brain,
              },
              {
                num: '05',
                title: 'Collaborative Ecosystem',
                desc: 'Cross-sector partnership infrastructure',
                icon: Handshake,
              },
            ].map((pillar, idx) => (
              <ScrollReveal
                key={pillar.num}
                delay={idx * 100}
                className="h-full"
              >
                <div className="bg-white border border-border rounded-xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mb-4">
                    <pillar.icon size={28} className="text-teal" />
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-2">
                    Pillar {pillar.num}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-muted text-sm mb-6">{pillar.desc}</p>
                  <Link
                    to="/pillars"
                    className="text-teal font-semibold text-sm hover:gap-2 inline-flex items-center gap-1 transition-all"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Impact Stats */}
      <section className="py-20 bg-sky">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-serif text-4xl font-bold text-navy text-center mb-12">
              Our Impact
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '100+', label: 'Ecosystem Stakeholders' },
              { value: '25+', label: 'Research Frameworks' },
              { value: '50K+', label: 'Citizens Reached' },
              { value: '10+', label: 'AI Themes' },
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} delay={idx * 150}>
                <div className="text-center">
                  <div className="font-serif text-5xl font-bold text-navy mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Use Cases Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0}>
            <div className="text-center mb-12">
              <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
                AI in Action
              </div>
              <h2 className="font-serif text-4xl font-bold text-navy">AI for Real Impact</h2>
              <p className="text-muted mt-4 max-w-2xl mx-auto">
                Exploring how AI can solve real challenges in governance, welfare, and citizen protection
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: 'Governance Intelligence',
                desc: 'AI insights for public administration and policy impact',
              },
              {
                icon: Heart,
                title: 'Welfare Analytics',
                desc: 'Smart systems for citizen welfare visibility and targeting',
              },
              {
                icon: Shield,
                title: 'Fraud Awareness',
                desc: 'Protecting citizens from digital fraud and scams',
              },
            ].map((useCase, idx) => (
              <ScrollReveal key={useCase.title} delay={idx * 100}>
                <div className="bg-offwhite border border-border rounded-xl p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <useCase.icon size={40} className="text-teal mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-muted text-sm mb-6">{useCase.desc}</p>
                  <Link
                    to="/use-cases"
                    className="text-teal font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Explore <ArrowRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: CTA Banner */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl font-bold mb-6">
              Ready to Build AI for Public Good Together?
            </h2>
            <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
              Join our growing ecosystem of researchers, institutions, and innovators committed to responsible AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/collaborate"
                className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
              >
                Collaborate With Us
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

// Icon component for Handshake (not in lucide-react by default)
function Handshake(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11 12h8" />
      <path d="M12 3c-.667.667-1 1.5-1 2.5S11.333 7.833 12 8.5c.667-.667 1-1.5 1-2.5S12.667 3.667 12 3z" />
      <path d="M7 8c.667.667 1 1.5 1 2.5s-.333 1.833-1 2.5c-.667-.667-1-1.5-1-2.5s.333-1.833 1-2.5z" />
      <path d="M17 8c.667.667 1 1.5 1 2.5s-.333 1.833-1 2.5c-.667-.667-1-1.5-1-2.5s.333-1.833 1-2.5z" />
      <path d="M12 13.5c.667.667 1 1.5 1 2.5s-.333 1.833-1 2.5c-.667-.667-1-1.5-1-2.5s.333-1.833 1-2.5z" />
      <path d="M7 13.5c.667.667 1 1.5 1 2.5s-.333 1.833-1 2.5c-.667-.667-1-1.5-1-2.5s.333-1.833 1-2.5z" />
    </svg>
  )
}
