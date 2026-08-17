import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTABanner({ headline, subtext, buttonLabel }) {
  const navigate = useNavigate();

  return (
    <section
      style={{ backgroundColor: '#cd3e2d' }}
      className="relative overflow-hidden"
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.8) 39px, rgba(255,255,255,0.8) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.8) 39px, rgba(255,255,255,0.8) 40px)',
        }}
      />

      {/* Radial highlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 md:px-12 py-[96px] md:py-[120px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-10"
        >
          {/* Text block */}
          <div className="max-w-[640px]">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] uppercase text-white/70 mb-4"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Work with MOTM
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-white font-semibold leading-[1.08] tracking-[-0.02em]"
              style={{
                fontFamily: 'Urbanist, sans-serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              }}
            >
              {headline || 'Ready to Build Predictable Growth?'}
            </motion.h2>

            {subtext && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-white/80 leading-relaxed max-w-[56ch]"
                style={{
                  fontFamily: 'Figtree, sans-serif',
                  fontSize: '1.0625rem',
                }}
              >
                {subtext}
              </motion.p>
            )}
          </div>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <button
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center gap-3 bg-white text-[#cd3e2d] rounded-xl px-8 py-4 font-semibold transition-all duration-200 hover:bg-white/90 hover:gap-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#cd3e2d]"
              style={{ fontFamily: 'Figtree, sans-serif', fontSize: '1rem' }}
            >
              {buttonLabel || 'Reach Out & Connect'}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}