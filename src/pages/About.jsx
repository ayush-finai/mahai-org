import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Shield,
  Users,
  Eye,
  Lock,
  Globe,
  Lightbulb,
  Check,
  ArrowRight,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import aboutBanner from '../aboutpage-banner.png'

export default function About() {
  useEffect(() => {
    document.title = 'About — MAHA AI'
  }, [])

  return (
    <div className="w-full">
      {/* Section 1: Page Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={aboutBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/70" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              About MAHA AI
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              A Public-Interest Initiative Advancing Responsible AI
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              MAHA AI is a registered public-interest NGO dedicated to enabling responsible Artificial Intelligence adoption, collaborative innovation, and institutional AI ecosystems across Maharashtra. Our mission is simple: ensure AI serves the public good.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission Block */}
          <ScrollReveal delay={0} className="mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
                  Our Mission
                </div>
                <h2 className="font-serif text-4xl font-bold text-navy mb-6">Our Mission</h2>
                <p className="text-base text-[#1A1F2E] leading-relaxed mb-4">
                  MAHA AI is a registered public-interest initiative dedicated to enabling responsible Artificial Intelligence adoption, collaborative innovation, governance-aligned AI frameworks, and institutional AI ecosystems across Maharashtra.
                </p>
                <p className="text-base text-[#1A1F2E] leading-relaxed">
                  We work with academia, civil society, BFSI institutions, and government-adjacent bodies to ensure AI serves the public good, protects citizen welfare, and maintains transparency and explainability in all public-facing systems.
                </p>
              </div>

              {/* Right: Stats grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-offwhite rounded-xl p-6 border border-border">
                  <div className="text-3xl font-bold text-navy font-serif mb-2">50+</div>
                  <p className="text-sm font-medium text-muted">Research & Pilot Frameworks</p>
                </div>
                <div className="bg-offwhite rounded-xl p-6 border border-border">
                  <div className="text-3xl font-bold text-navy font-serif mb-2">100+</div>
                  <p className="text-sm font-medium text-muted">Ecosystem Partners</p>
                </div>
                <div className="bg-offwhite rounded-xl p-6 border border-border">
                  <div className="text-3xl font-bold text-navy font-serif mb-2">5</div>
                  <p className="text-sm font-medium text-muted">Institutional Pillars</p>
                </div>
                <div className="bg-offwhite rounded-xl p-6 border border-border">
                  <div className="text-3xl font-bold text-navy font-serif mb-2">10+</div>
                  <p className="text-sm font-medium text-muted">AI Research Themes</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Vision Block */}
          <ScrollReveal delay={100} className="mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Blockquote */}
              <div className="order-2 lg:order-1">
                <div className="bg-navy text-white rounded-xl p-8 border-l-4 border-teal">
                  <blockquote className="font-serif text-2xl font-bold italic">
                    "AI must serve every citizen — not just the privileged few."
                  </blockquote>
                </div>
              </div>

              {/* Right: Vision Text */}
              <div className="order-1 lg:order-2">
                <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
                  Our Vision
                </div>
                <h2 className="font-serif text-4xl font-bold text-navy mb-6">Our Vision</h2>
                <p className="text-base text-[#1A1F2E] leading-relaxed mb-4">
                  We envision a Maharashtra where AI is not a tool of exclusion, but an engine of equity — where governance is transparent, welfare is accessible, and every citizen is protected from digital harm.
                </p>
                <p className="text-base text-[#1A1F2E] leading-relaxed">
                  In this future, public institutions use AI responsibly, citizens understand the decisions that affect them, and Maharashtra leads India in demonstrating how public-interest AI can be built at scale.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Core Values */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              What We Stand For
            </div>
            <h2 className="font-serif text-4xl font-bold text-navy">Our Core Values</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Responsible Innovation', desc: 'AI built with accountability and ethical oversight' },
              { icon: Users, title: 'Citizen-Centric AI', desc: 'Systems designed for citizen welfare and protection' },
              { icon: Eye, title: 'Ethical Awareness', desc: 'Transparency in AI decision-making and implications' },
              { icon: Lightbulb, title: 'Explainability', desc: 'Citizens must understand how AI affects them' },
              { icon: Lock, title: 'Privacy-Conscious Design', desc: 'Data protection and citizen privacy paramount' },
              { icon: Globe, title: 'Public-Interest Orientation', desc: 'All work serves the broader public good' },
            ].map((value, idx) => (
              <ScrollReveal key={value.title} delay={idx * 100}>
                <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <value.icon size={32} className="text-teal mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">{value.title}</h3>
                  <p className="text-muted text-sm flex-1">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* One more value - Human Oversight (7th) */}
          <div className="mt-8">
            <ScrollReveal delay={600}>
              <div className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <Users size={32} className="text-teal mb-4" />
                <h3 className="font-serif text-xl font-semibold text-navy mb-3">Human Oversight</h3>
                <p className="text-muted text-sm flex-1">Technology must always serve human judgment and agency</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 4: What We Do */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              Our Work
            </div>
            <h2 className="font-serif text-4xl font-bold text-navy">What We Do</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Promote Responsible AI Adoption',
                desc: 'Across public and institutional ecosystems through frameworks, guidelines, and governance models',
              },
              {
                title: 'Encourage Public-Interest Innovation',
                desc: 'Through research, pilot frameworks, and community-driven AI projects for public good',
              },
              {
                title: 'Support Institutional AI Readiness',
                desc: 'Via capacity building, training programs, and governance infrastructure development',
              },
              {
                title: 'Foster Collaborative Ecosystems',
                desc: 'Across academia, civil society, BFSI, industry, and government-adjacent bodies',
              },
              {
                title: 'Build AI Awareness & Literacy',
                desc: 'Among citizens, youth, and institutional stakeholders on responsible AI implications',
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 100}>
                <div className="flex gap-4 p-6 bg-offwhite rounded-xl border border-border">
                  <div className="flex-shrink-0">
                    <Check size={24} className="text-teal mt-1" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-navy mb-2">{item.title}</h3>
                    <p className="text-muted text-sm">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Team / Leadership */}
      <section className="py-20 bg-sky">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">Our Leadership</h2>
            <p className="text-muted mt-4">
              A team of researchers, technologists, and policy experts
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {[
              { initials: 'RA', name: 'Research Advisor', role: 'Co-Founder & Research Lead' },
              { initials: 'PL', name: 'Policy Lead', role: 'Co-Founder & Policy Director' },
              { initials: 'TE', name: 'Tech Expert', role: 'Co-Founder & Engineering Lead' },
            ].map((member) => (
              <ScrollReveal key={member.initials} delay={0}>
                <div className="bg-white rounded-xl p-8 border border-border text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-navy text-white rounded-full flex items-center justify-center text-2xl font-bold font-serif mx-auto mb-4">
                    {member.initials}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-navy mb-1">{member.name}</h3>
                  <p className="text-teal text-sm font-medium">{member.role}</p>
                  <p className="text-muted text-sm mt-3">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300} className="text-center">
            <p className="text-muted italic">
              Detailed team profiles and expanded leadership team information coming soon
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6: NGO Registration Note */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-sky border-l-4 border-teal rounded-xl p-8 max-w-3xl mx-auto">
              <h3 className="font-serif text-xl font-semibold text-navy mb-4">
                MAHA AI's Institutional Status
              </h3>
              <p className="text-base text-[#1A1F2E] leading-relaxed">
                MAHA AI is an independent public-interest initiative. It is <strong>not affiliated</strong> with any political party, government body, or regulatory authority. We are not a government agency, statutory body, or official state institution. 
              </p>
              <p className="text-base text-[#1A1F2E] leading-relaxed mt-4">
                All our activities are focused on research, awareness, ecosystem collaboration, and responsible AI advocacy. We work alongside government bodies and institutions as independent partners, always maintaining our autonomy and commitment to public interest.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold mb-6">Want to Learn More?</h2>
            <p className="text-gray-200 mb-8">
              Explore our pillars, research, and partnership opportunities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pillars"
                className="bg-teal hover:bg-teal/90 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
              >
                Explore Our Pillars
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-navy px-8 py-3 rounded-md font-semibold transition-all duration-200 inline-block"
              >
                Get In Touch
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
