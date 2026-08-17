import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { images } from '../data/images';

const ACCENT = '#cd3e2d';

function ThemedFallbackPanel() {
  return (
    <div
      className="absolute inset-0 w-full h-full"
      style={{
        background:
          'linear-gradient(135deg, #0a0a0a 0%, #111111 40%, #1a0a08 70%, #0d0d0d 100%)',
      }}
    >
      {/* Blueprint grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(205,62,45,0.06) 0%, transparent 70%)',
        }}
      />
      {/* Film grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const headlineWords = ['Many', 'Businesses', 'Have', 'Potential.'];
  const headlineLine2 = ['Few', 'Build', 'Predictable', 'Growth.'];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const subtleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {images.heroBackground ? (
          <img
            src={images.heroBackground}
            alt="MOTM Technologies — industrial growth partner"
            className="w-full h-full object-cover"
            loading="eager"
          />
        ) : (
          <ThemedFallbackPanel />
        )}
        {/* Dark overlay to ensure text legibility over any bg */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.75) 60%, rgba(10,10,10,0.55) 100%)',
          }}
        />
      </div>

      {/* Accent bar — left edge */}
      <div
        className="absolute left-0 top-1/4 bottom-1/4 w-[3px] hidden lg:block"
        style={{ background: ACCENT, opacity: 0.7 }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-16 pt-32 pb-24 md:pt-36 md:pb-28">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="inline-block text-xs font-medium tracking-[0.22em] uppercase mb-6"
            style={{ color: ACCENT, fontFamily: "'Figtree', sans-serif" }}
          >
            B2B Growth Partner for Industrial &amp; Engineering Companies
          </motion.span>

          {/* Headline — word-by-word kinetic reveal */}
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="leading-[1.04] tracking-[-0.02em]"
            style={{
              fontFamily: "'Urbanist', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              color: '#ffffff',
            }}
          >
            <span className="flex flex-wrap gap-x-[0.28em] mb-1">
              {headlineWords.map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="flex flex-wrap gap-x-[0.28em]">
              {headlineLine2.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="inline-block"
                  style={
                    word === 'Predictable' || word === 'Growth.'
                      ? { color: ACCENT }
                      : {}
                  }
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={subtleVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.72, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 text-lg leading-relaxed max-w-[62ch]"
            style={{
              color: 'rgba(255,255,255,0.72)',
              fontFamily: "'Figtree', sans-serif",
              fontWeight: 400,
            }}
          >
            MOTM operates as your embedded growth engine — not an outside vendor. We combine
            industrial sales expertise, account-based strategy, and 360&deg; omnichannel
            execution to build the qualified pipeline your business needs to grow on its
            own terms.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.88, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
          >
            {[
              { value: '140+', label: 'Businesses Supported' },
              { value: '100+', label: 'Engineers and Specialists' },
            ].map(({ value, label }) => (
              <div key={label} className="flex items-baseline gap-2">
                <span
                  className="font-bold tabular-nums"
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    color: '#ffffff',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {value}
                </span>
                <span
                  className="text-sm"
                  style={{
                    color: 'rgba(255,255,255,0.5)',
                    fontFamily: "'Figtree', sans-serif",
                    letterSpacing: '0.01em',
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.02, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap gap-4 items-center"
          >
            {/* Primary CTA */}
            <button
              onClick={handleScrollToServices}
              className="group inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                background: ACCENT,
                fontFamily: "'Figtree', sans-serif",
                fontSize: '0.975rem',
                focusVisibleRingColor: ACCENT,
              }}
              aria-label="See how we work — scroll to services"
            >
              See How We Work
              <ChevronDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            {/* Secondary CTA */}
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl border px-7 py-3.5 font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                borderColor: 'rgba(255,255,255,0.22)',
                color: '#ffffff',
                fontFamily: "'Figtree', sans-serif",
                fontSize: '0.975rem',
                background: 'rgba(255,255,255,0.05)',
              }}
              aria-label="Reach out and connect — go to contact page"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = ACCENT;
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)';
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              Reach Out &amp; Connect
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        aria-hidden="true"
      >
        <span
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Figtree', sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" style={{ color: 'rgba(255,255,255,0.3)' }} />
        </motion.div>
      </motion.div>

      {/* Bottom fade into page */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #0a0a0a)',
        }}
      />
    </section>
  );
}