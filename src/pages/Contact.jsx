import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building2, CheckCircle2, Users, Briefcase, Target } from 'lucide-react';
import LeadForm from '../components/LeadForm';
import SectionHeading from '../components/SectionHeading';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const qualifiers = [
  {
    icon: Building2,
    label: 'Industrial and engineering product manufacturers',
  },
  {
    icon: Target,
    label: 'Companies struggling with consistent B2B lead generation',
  },
  {
    icon: Briefcase,
    label: 'Businesses facing sales conversion and follow-up challenges',
  },
  {
    icon: Users,
    label: 'Organizations wanting a structured manufacturing sales strategy',
  },
  {
    icon: CheckCircle2,
    label: 'Companies aiming to improve market visibility and business development',
  },
];

export default function Contact() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      {/* Page Hero */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        {/* Blueprint grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Radial glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="w-[640px] h-[360px] rounded-full opacity-10 blur-[120px]"
            style={{ background: 'radial-gradient(ellipse, #cd3e2d 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-block text-xs tracking-[0.22em] uppercase font-medium mb-5"
            style={{ color: '#cd3e2d', fontFamily: 'Figtree, sans-serif' }}
          >
            Get in Touch
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.08}
            className="font-display font-semibold tracking-[-0.02em] leading-[1.05] mb-6"
            style={{
              fontFamily: 'Urbanist, sans-serif',
              fontSize: 'clamp(3rem, 6vw, 6rem)',
              color: '#f5f5f5',
            }}
          >
            Reach Out &amp; Connect
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="text-lg leading-relaxed mx-auto max-w-[58ch]"
            style={{ fontFamily: 'Figtree, sans-serif', color: '#a3a3a3' }}
          >
            Need to do Business with us? Tell us about your company and your growth challenges. MOTM works as your embedded growth engine to build a predictable pipeline for your industrial or engineering business.
          </motion.p>
        </div>
      </section>

      {/* Main content grid */}
      <section className="pb-28 md:pb-36">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* Lead Form — centered prominent column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="lg:col-span-3"
            >
              <div
                className="rounded-2xl border p-8 md:p-10"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderColor: 'rgba(205,62,45,0.18)',
                }}
              >
                <h2
                  className="font-semibold text-2xl mb-2 tracking-[-0.01em]"
                  style={{ fontFamily: 'Urbanist, sans-serif', color: '#f5f5f5' }}
                >
                  Start the Conversation
                </h2>
                <p
                  className="text-sm mb-8"
                  style={{ fontFamily: 'Figtree, sans-serif', color: '#737373' }}
                >
                  Share your details and we will reach out to explore how MOTM can support your growth.
                </p>
                <LeadForm />
              </div>
            </motion.div>

            {/* Right column: contact details + qualifier */}
            <div className="lg:col-span-2 flex flex-col gap-8">

              {/* Contact Details */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.1}
                className="rounded-2xl border p-8"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderColor: 'rgba(205,62,45,0.14)',
                }}
              >
                <h3
                  className="font-semibold text-lg mb-6 tracking-[-0.01em]"
                  style={{ fontFamily: 'Urbanist, sans-serif', color: '#f5f5f5' }}
                >
                  Contact Details
                </h3>

                <div className="flex flex-col gap-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div
                      className="mt-1 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(205,62,45,0.12)', border: '1px solid rgba(205,62,45,0.22)' }}
                    >
                      <MapPin className="w-4 h-4" style={{ color: '#cd3e2d' }} />
                    </div>
                    <div>
                      <p
                        className="text-xs uppercase tracking-[0.15em] mb-1"
                        style={{ fontFamily: 'Figtree, sans-serif', color: '#cd3e2d' }}
                      >
                        Office
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ fontFamily: 'Figtree, sans-serif', color: '#c4c4c4' }}
                      >
                        Beside Mahindra Showroom, First Floor,
                        <br />
                        Reality Warehousing Pvt Ltd,
                        <br />
                        Gat No.-1337/1, Pune-Nagar Road,
                        <br />
                        Wagholi, Pune-412207, India.
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />

                  {/* Location note */}
                  <div className="flex items-start gap-4">
                    <div
                      className="mt-1 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(6,106,171,0.12)', border: '1px solid rgba(6,106,171,0.22)' }}
                    >
                      <Building2 className="w-4 h-4" style={{ color: '#066aab' }} />
                    </div>
                    <div>
                      <p
                        className="text-xs uppercase tracking-[0.15em] mb-1"
                        style={{ fontFamily: 'Figtree, sans-serif', color: '#066aab' }}
                      >
                        Region
                      </p>
                      <p
                        className="text-sm"
                        style={{ fontFamily: 'Figtree, sans-serif', color: '#c4c4c4' }}
                      >
                        Wagholi, Pune — serving industrial and engineering companies across India.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Map Placeholder Panel */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.18}
                className="rounded-2xl border overflow-hidden"
                style={{ borderColor: 'rgba(205,62,45,0.14)' }}
              >
                <div
                  className="relative w-full h-52 flex flex-col items-center justify-center gap-3"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                >
                  {/* Faint grid inside map panel */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(6,106,171,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(6,106,171,0.8) 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />
                  <div
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(205,62,45,0.16)', border: '1px solid rgba(205,62,45,0.3)' }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: '#cd3e2d' }} />
                  </div>
                  <p
                    className="relative z-10 text-sm font-medium"
                    style={{ fontFamily: 'Figtree, sans-serif', color: '#737373' }}
                  >
                    Wagholi, Pune-412207
                  </p>
                  <p
                    className="relative z-10 text-xs"
                    style={{ fontFamily: 'Figtree, sans-serif', color: '#525252' }}
                  >
                    Pune-Nagar Road, Maharashtra, India
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Who MOTM Works With */}
      <section
        className="py-20 md:py-28 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            className="text-center mb-14"
          >
            <span
              className="inline-block text-xs tracking-[0.22em] uppercase font-medium mb-4"
              style={{ fontFamily: 'Figtree, sans-serif', color: '#cd3e2d' }}
            >
              Who We Work With
            </span>
            <h2
              className="font-semibold tracking-[-0.02em] leading-[1.1]"
              style={{
                fontFamily: 'Urbanist, sans-serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                color: '#f5f5f5',
              }}
            >
              Built for Industrial and Engineering B2B Companies
            </h2>
            <p
              className="mt-4 mx-auto max-w-[58ch] text-base leading-relaxed"
              style={{ fontFamily: 'Figtree, sans-serif', color: '#737373' }}
            >
              MOTM partners with companies that manufacture or sell industrial and engineering products and need a structured, predictable growth system. If any of the below describes your business, we should talk.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualifiers.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={index * 0.08}
                  className="flex items-start gap-4 rounded-2xl border p-6 transition-colors duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    borderColor: 'rgba(205,62,45,0.12)',
                  }}
                  whileHover={{ borderColor: 'rgba(205,62,45,0.35)' }}
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(205,62,45,0.1)', border: '1px solid rgba(205,62,45,0.2)' }}
                  >
                    <Icon className="w-4 h-4" style={{ color: '#cd3e2d' }} />
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: 'Figtree, sans-serif', color: '#c4c4c4' }}
                  >
                    {item.label}
                  </p>
                </motion.div>
              );
            })}

            {/* Sixth cell: CTA card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={qualifiers.length * 0.08}
              className="flex flex-col items-start justify-between rounded-2xl border p-6"
              style={{
                background: 'rgba(205,62,45,0.06)',
                borderColor: 'rgba(205,62,45,0.28)',
              }}
            >
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ fontFamily: 'Figtree, sans-serif', color: '#c4c4c4' }}
              >
                If your company sells industrial or engineering products and wants predictable B2B growth, reach out now.
              </p>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
                style={{ background: '#cd3e2d', fontFamily: 'Figtree, sans-serif' }}
              >
                Fill Out the Form Above
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}