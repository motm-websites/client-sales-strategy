import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowRight, Linkedin } from 'lucide-react';

const navGroups = [
  {
    label: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Work', to: '/work' },
      { label: 'Insights', to: '/insights' },
    ],
  },
  {
    label: 'Services',
    links: [
      { label: 'Understanding Your Business', to: '/services' },
      { label: 'Defining the Right Direction', to: '/services' },
      { label: 'Executing Across the Market', to: '/services' },
      { label: 'Account-Based Marketing', to: '/services' },
      { label: 'Continuous Improvement', to: '/services' },
    ],
  },
  {
    label: 'Industries',
    links: [
      { label: 'Industrial Manufacturing', to: '/industries' },
      { label: 'Precision Components', to: '/industries' },
      { label: 'Automation', to: '/industries' },
      { label: 'EPC Companies', to: '/industries' },
      { label: 'Engineering Products', to: '/industries' },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 text-white">
      {/* CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <span
              className="text-xs tracking-[0.2em] uppercase font-medium mb-3 block"
              style={{ color: '#cd3e2d', fontFamily: 'Outfit, sans-serif' }}
            >
              Need to do Business with us
            </span>
            <h2
              className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight"
              style={{ fontFamily: 'Urbanist, sans-serif', letterSpacing: '-0.02em' }}
            >
              Ready to build a predictable growth pipeline?
            </h2>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ backgroundColor: '#cd3e2d', fontFamily: 'Outfit, sans-serif' }}
            >
              Reach Out &amp; Connect
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-[1280px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: 'Urbanist, sans-serif', color: '#ffffff' }}
              >
                MOTM<span style={{ color: '#cd3e2d' }}>.</span>
              </span>
              <span
                className="ml-2 text-sm font-medium text-white/50 tracking-wide"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Technologies
              </span>
            </Link>

            <p
              className="text-white/60 text-sm leading-relaxed max-w-[34ch] mb-8"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Many Businesses Have Potential. Few Build Predictable Growth.
            </p>

            {/* Address */}
            <div className="flex gap-3 mb-4">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: '#cd3e2d' }} />
              <address
                className="not-italic text-white/55 text-sm leading-relaxed"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Beside Mahindra Showroom, First Floor,<br />
                Reality Warehousing Pvt Ltd,<br />
                Gat No.-1337/1, Pune-Nagar Road,<br />
                Wagholi, Pune-412207, India.
              </address>
            </div>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MOTM Technologies on LinkedIn"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:border-[#cd3e2d]/50 hover:text-[#cd3e2d] transition-colors duration-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav Groups */}
          {navGroups.map((group) => (
            <div key={group.label}>
              <h3
                className="text-xs tracking-[0.18em] uppercase font-semibold mb-5 text-white/40"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {group.label}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p
            className="text-white/35 text-xs"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {'\u00a9'} 2026 MOTM Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/contact"
              className="text-xs text-white/35 hover:text-white/60 transition-colors duration-200"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Contact
            </Link>
            <Link
              to="/insights"
              className="text-xs text-white/35 hover:text-white/60 transition-colors duration-200"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Insights
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}