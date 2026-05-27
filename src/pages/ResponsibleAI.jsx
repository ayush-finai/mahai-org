import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Eye,
  Lock,
  Users,
  CheckCircle,
  FileText,
  Lightbulb,
  ArrowRight,
  Download,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import responsibleBanner from '../respnsible-banner.png'

const principles = [
  {
    icon: Eye,
    title: 'Explainability',
    desc: 'AI decisions must be understandable to citizens and stakeholders who are affected by them.',
  },
  {
    icon: CheckCircle,
    title: 'Transparency',
    desc: 'Public AI systems must clearly disclose their purpose, limitations, and decision-making processes.',
  },
  {
    icon: Users,
    title: 'Human Oversight',
    desc: 'Technology must serve human judgment. Humans must retain authority over consequential decisions.',
  },
  {
    icon: Lock,
    title: 'Privacy-Conscious Thinking',
    desc: 'Citizen data must be protected. Privacy is a right, not a convenience to be traded away.',
  },
  {
    icon: Lightbulb,
    title: 'Citizen-Centric Design',
    desc: 'AI systems must be built with citizens in mind — considering their needs, vulnerabilities, and rights.',
  },
  {
    icon: FileText,
    title: 'Inclusive Innovation',
    desc: 'AI benefits must be accessible to all communities, especially marginalized and underserved populations.',
  },
]

export default function ResponsibleAI() {
  useEffect(() => {
    document.title = 'Responsible AI — MAHA AI'
  }, [])

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="min-h-[60vh] relative text-white flex items-center py-16 overflow-hidden">
        <img
          src={responsibleBanner}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-center scale-110"
        />
        <div className="absolute inset-0 bg-navy/80" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
          <ScrollReveal delay={0}>
            <div className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-4">
              Our Commitment
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-6">
              Responsible AI Principles
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Our approach to AI development and deployment is grounded in six core principles that prioritize citizen welfare, transparency, and democratic accountability.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Six Principles */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, idx) => (
              <ScrollReveal key={principle.title} delay={idx * 100}>
                <div className="bg-offwhite border border-border rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <principle.icon size={40} className="text-teal mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Deep Dive on Each Principle */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-navy">What This Means in Practice</h2>
          </ScrollReveal>

          <div className="space-y-12">
            {/* Explainability */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <Eye size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Explainability
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  When an AI system makes a decision that affects a citizen—whether denying a welfare benefit, routing a grievance, or flagging a fraud case—the citizen has a right to understand why. MAHA AI advocates for interpretable models, clear decision pathways, and accessible explanations that don't require technical expertise.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> A welfare beneficiary system should explain not just that an individual was identified for a particular program, but why — which indicators matched their profile.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Transparency */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <CheckCircle size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Transparency
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  Public institutions using AI must disclose this fact clearly. Citizens deserve to know when an algorithm is involved in a decision. We advocate for transparent documentation of AI systems' capabilities, limitations, and failure modes.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> A government grievance system should clearly state "This system uses AI to categorize and route your complaint" and provide information on accuracy rates and human review mechanisms.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Human Oversight */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <Users size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Human Oversight
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  AI is a tool, not a replacement for human judgment in high-stakes decisions. We advocate for systems where humans retain veto power, citizens can appeal automated decisions, and oversight mechanisms hold institutions accountable.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> Welfare eligibility decisions may be AI-assisted, but final approval should rest with human administrators who can consider contextual factors the model might miss.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Privacy */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <Lock size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Privacy-Conscious Thinking
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  AI systems often require data, but data collection has consequences. We advocate for privacy by design, minimal data collection, strong consent mechanisms, and alignment with India's Digital Personal Data Protection (DPDP) Act principles.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> A financial inclusion assessment system should collect only necessary data, securely store it, and provide citizens with clear information on data usage and retention.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Citizen-Centric */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <Lightbulb size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Citizen-Centric Design
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  AI systems for public good must be designed *with* citizens, not for them. We advocate for participatory design, community feedback mechanisms, and accessibility considerations for diverse populations including non-digital users.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> An AI system for rural health surveillance should include feedback from health workers and patients, offer multiple access modalities (phone, web, in-person), and be available in local languages.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Inclusive Innovation */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <FileText size={32} className="text-teal flex-shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      Inclusive Innovation
                    </h3>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  AI innovation should prioritize underserved and marginalized communities. We advocate for innovation focused on rural development, financial inclusion for the unbanked, and protection for vulnerable populations from digital harm.
                </p>
                <div className="bg-sky rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-navy font-medium">
                    <strong>Example:</strong> Rather than optimizing AI for urban digital populations, we focus on designing systems that benefit rural and non-digital communities through alternative access channels and community education.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 4: DPDP Alignment */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} className="mb-12">
            <h2 className="font-serif text-4xl font-bold">DPDP Act Alignment</h2>
            <p className="text-gray-200 mt-4">
              How MAHA AI aligns with India's Digital Personal Data Protection Act
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal delay={100}>
              <p className="text-gray-200 leading-relaxed mb-6">
                India's Digital Personal Data Protection (DPDP) Act establishes principles for responsible data handling. MAHA AI deeply aligns with these principles:
              </p>
              <ul className="space-y-4">
                {[
                  { title: 'Lawful Basis', desc: 'We use citizen data only for legitimate public-interest purposes with proper consent' },
                  { title: 'Purpose Limitation', desc: 'Data collected for one purpose is not repurposed without explicit consent' },
                  { title: 'Data Minimization', desc: 'We collect only the data necessary for the specific AI application' },
                  { title: 'Accuracy & Security', desc: 'Strict protocols for data accuracy and protection against breaches' },
                  { title: 'Citizen Rights', desc: 'Citizens have rights to access, correct, and delete their data' },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <CheckCircle size={20} className="text-teal flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-gray-300 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-white bg-opacity-10 rounded-xl p-8 border border-white border-opacity-20">
                <h3 className="font-serif text-2xl font-bold mb-4">What We've Built</h3>
                <p className="text-gray-200 text-sm leading-relaxed mb-6">
                  We have developed comprehensive DPDP compliance frameworks for public institutions adopting AI, including:
                </p>
                <ul className="space-y-3">
                  {[
                    'Data governance policy templates',
                    'Privacy impact assessment frameworks',
                    'Citizen consent & opt-out mechanisms',
                    'Data audit & retention guidelines',
                    'Breach notification protocols',
                    'Citizen rights fulfillment procedures',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <span className="text-teal mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 5: Framework Download */}
      <section className="py-16 bg-sky">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold text-navy mb-6">
              Download Our Responsible AI Framework
            </h2>
            <p className="text-muted mb-8 max-w-2xl mx-auto">
              A comprehensive guide for institutions seeking to adopt AI responsibly, with templates, checklists, and case studies.
            </p>
            <a
              href="#"
              className="bg-navy hover:bg-navy-light text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <Download size={20} />
              Download Framework (PDF)
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold text-navy mb-4">
              Build Responsible AI With Us
            </h2>
            <p className="text-muted mb-8">
              We support institutions in adopting these principles through training, governance frameworks, and ongoing collaboration.
            </p>
            <Link
              to="/collaborate"
              className="bg-navy hover:bg-navy-light text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-block"
            >
              Explore Partnership Opportunities →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
