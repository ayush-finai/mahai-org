import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1: Brand */}
          <div>
            <div className="mb-4">
              <span className="font-serif font-bold text-2xl text-teal">MAHA</span>
              <span className="font-serif font-bold text-2xl text-white"> AI</span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              A public-interest NGO advancing responsible AI for governance, welfare, and citizen empowerment across Maharashtra.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:contact@mahaai.in" className="text-gray-300 hover:text-teal transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Col 2: Initiative */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Initiative</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-teal transition-colors">
                  About MAHA AI
                </Link>
              </li>
              <li>
                <Link to="/pillars" className="text-gray-300 hover:text-teal transition-colors">
                  Five Pillars
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-gray-300 hover:text-teal transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link to="/responsible-ai" className="text-gray-300 hover:text-teal transition-colors">
                  Responsible AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Ecosystem */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Ecosystem</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/collaborate" className="text-gray-300 hover:text-teal transition-colors">
                  Collaborations
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  CSR Partners
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Academic Tie-ups
                </a>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-teal transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Focus Areas */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Focus Areas</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Governance AI
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Welfare Intelligence
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Financial Inclusion
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Citizen Protection
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Connect */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-teal transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Volunteer Opportunities
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Whitepapers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal transition-colors">
                  Newsletter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 py-8">
          {/* Copyright */}
          <div className="text-sm text-gray-300 mb-4">
            <p>&copy; 2024 MAHA AI. All rights reserved.</p>
          </div>

          {/* Disclaimer */}
          <div className="text-xs text-gray-400 leading-relaxed">
            <p>
              <strong>Disclaimer:</strong> MAHA AI is an independent public-interest NGO. It does not claim to be a government authority, regulator, statutory body, or official state agency. All activities are focused on research, awareness, ecosystem collaboration, and responsible AI advocacy.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
