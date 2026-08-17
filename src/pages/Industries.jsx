import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Factory, Cog, Layers, Zap, HardHat, Target, TrendingUp, Users } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import { industries } from '../data/industries';
import { images } from '../data/images';

const industryIcons = {
  'Industrial Manufacturing': Factory,
  'Engineering Products': Cog,
  'Precision Components': Layers,
  'Automation': Zap,
  'EPC': HardHat,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const qualifyingCriteria = [
  'Manufacture industrial or engineering products',
  'Struggle with consistent B2B lead generation',
  'Face challenges in sales conversion and follow-ups',
  'Lack a clear manufacturing sales strategy',
  'Want to improve market visibility and business development',
];

const targetSegments = [
  {
    icon: Factory,
    label: 'Industrial Manufacturers',
    description: 'Companies producing industrial goods that need structured B2B pipelines to reach OEMs, contractors, and plant buyers.',
  },
  {
    icon: Cog,
    label: 'Engineering Product Makers',
    description: 'Businesses with technical product lines requiring targeted outreach to procurement and engineering decision-makers.',
  },
  {
    icon: Layers,
    label: 'Precision Component Suppliers',
    description: 'Precision and high-tolerance component manufacturers serving MNCs and tier-1 customers who demand premium positioning.',
  },
  {
    icon: Zap,
    label: 'Automation Companies',
    description: 'Premium and industrial automation firms needing an ABM-led approach to reach the right plants and decision-makers.',
  },
  {
    icon: HardHat,
    label: 'EPC Companies',
    description: 'Engineering, Procurement, and Construction firms looking to move beyond referral dependency to a structured, proactive pipeline.',
  },
  {
    icon: Users,
    label: 'Manufacturing MNCs in India',
    description: 'Multinational manufacturing operations in India scaling customer acquisition without sacrificing premium pricing or brand integrity.',
  },
];

function IndustryImagePanel({ industry, Icon }) {
  const imageKey = industry.imageKey;
  const src = imageKey && images[imageKey] ? images[imageKey] : null;

  if (src) {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
        <img
          src={src}
          alt={industry.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className="flex h-48 w-full items-center justify-center rounded-t-2xl border-b border-white/5 bg-gradient-to-br from-[#1a1a1a] to-[#111111]">
      <div className="flex flex-col items-center gap-3 opacity-60">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#cd3e2d]/30 bg-[#cd3e2d]/10">
          <Icon className="h-7 w-7 text-[#cd3e2d]" />
        </div>
        <span className="font-['Figtree'] text-xs uppercase tracking-[0.15em] text-white/40">
          {industry.name}
        </span>
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <div className="bg-[#0a0a0a] text-white">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-24 md:pt-40 md:pb-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block font-['Figtree'] text-xs uppercase tracking-[0.2em] text-[#cd3e2d]"
            >
              Who We Serve
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.1}
              className="mt-4 font-['Urbanist'] text-[clamp(3rem,6vw,6rem)] font-semibold leading-[1.05] tracking-[-0.02em]"
            >
              Industries We Serve
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="mt-6 max-w-[64ch] font-['Figtree'] text-lg leading-relaxed text-white/60"
            >
              MOTM is built for one world: industrial and engineering B2B. Deep
              sector knowledge, not broad generalist marketing, is what drives
              results in technical sales environments.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Intro — B2B Industrial Specialization */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20 md:items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-['Figtree'] text-xs uppercase tracking-[0.2em] text-[#cd3e2d]">
                Sector Depth
              </span>
              <h2 className="mt-4 font-['Urbanist'] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                Built for Industrial B2B. Not Adapted for It.
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <p className="font-['Figtree'] text-base leading-relaxed text-white/60 md:text-[17px]">
                Most growth agencies run the same playbook regardless of
                industry. MOTM was built specifically for industrial and
                engineering B2B — where buying committees are technical,
                sales cycles are long, and trust is earned through domain
                credibility, not clever ads.
              </p>
              <p className="mt-5 font-['Figtree'] text-base leading-relaxed text-white/60 md:text-[17px]">
                Our team is composed of engineers and specialists who
                understand the language, the procurement process, and the
                real decision-makers in manufacturing and engineering
                environments. That domain depth is what separates a
                structured pipeline from wasted outreach.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industry Cards Grid */}
      <section className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 text-center"
          >
            <span className="font-['Figtree'] text-xs uppercase tracking-[0.2em] text-[#cd3e2d]">
              Core Sectors
            </span>
            <h2 className="mt-4 font-['Urbanist'] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Five Sectors. One Focused Partner.
            </h2>
            <p className="mx-auto mt-4 max-w-[56ch] font-['Figtree'] text-base text-white/50 leading-relaxed">
              MOTM concentrates entirely within these segments — ensuring
              every strategy, message, and outreach is calibrated to your
              sector's real buying dynamics.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industryIcons[industry.name] || Factory;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/8 bg-[#111111] transition-colors duration-300 hover:border-[#cd3e2d]/30"
                >
                  <IndustryImagePanel industry={industry} Icon={Icon} />
                  <div className="p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#cd3e2d]/25 bg-[#cd3e2d]/10">
                        <Icon className="h-4 w-4 text-[#cd3e2d]" />
                      </div>
                      <h3 className="font-['Urbanist'] text-lg font-semibold leading-tight text-white">
                        {industry.name}
                      </h3>
                    </div>
                    {industry.description && (
                      <p className="font-['Figtree'] text-sm leading-relaxed text-white/55">
                        {industry.description}
                      </p>
                    )}
                    {industry.challenges && industry.challenges.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {industry.challenges.slice(0, 3).map((challenge, ci) => (
                          <li key={ci} className="flex items-start gap-2">
                            <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#cd3e2d]/70" />
                            <span className="font-['Figtree'] text-xs text-white/45 leading-relaxed">
                              {challenge}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Qualifying Criteria Callout */}
      <section className="border-t border-white/5 bg-[#0d0d0d] py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20 md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-['Figtree'] text-xs uppercase tracking-[0.2em] text-[#cd3e2d]">
                Right Fit
              </span>
              <h2 className="mt-4 font-['Urbanist'] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                Who MOTM Is Right For
              </h2>
              <p className="mt-5 font-['Figtree'] text-base leading-relaxed text-white/55">
                MOTM works best with businesses that are serious about
                building a structured, accountable growth system. If you
                recognize your situation in the list below, this is the
                right conversation to have.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#cd3e2d] px-6 py-3 font-['Figtree'] font-medium text-white transition-opacity hover:opacity-90"
                >
                  Start the Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="space-y-4"
            >
              {qualifyingCriteria.map((criterion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.15 + index * 0.07,
                  }}
                  className="flex items-start gap-4 rounded-xl border border-white/6 bg-[#161616] p-5 transition-colors hover:border-[#cd3e2d]/25"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#cd3e2d]" />
                  <span className="font-['Figtree'] text-[15px] leading-relaxed text-white/80">
                    {criterion}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Customer Segment Breakdown */}
      <section className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14"
          >
            <span className="font-['Figtree'] text-xs uppercase tracking-[0.2em] text-[#cd3e2d]">
              Customer Segments
            </span>
            <h2 className="mt-4 font-['Urbanist'] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Target Customer Breakdown
            </h2>
            <p className="mt-4 max-w-[58ch] font-['Figtree'] text-base leading-relaxed text-white/55">
              Not every B2B company is a fit. MOTM concentrates on the
              segments where structured industrial sales expertise produces
              the clearest results.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {targetSegments.map((segment, index) => {
              const Icon = segment.icon;
              return (
                <motion.div
                  key={segment.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: index * 0.07,
                  }}
                  className="group rounded-2xl border border-white/8 bg-[#111111] p-7 transition-colors duration-300 hover:border-[#cd3e2d]/30"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#cd3e2d]/25 bg-[#cd3e2d]/10">
                    <Icon className="h-5 w-5 text-[#cd3e2d]" />
                  </div>
                  <h3 className="mb-3 font-['Urbanist'] text-lg font-semibold leading-tight text-white">
                    {segment.label}
                  </h3>
                  <p className="font-['Figtree'] text-sm leading-relaxed text-white/55">
                    {segment.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transition strip — domain credibility signal */}
      <section className="border-t border-white/5 bg-[#0d0d0d] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center md:text-left"
            >
              <p className="font-['Urbanist'] text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
                140+ Businesses Supported Across These Sectors.
              </p>
              <p className="mt-2 font-['Figtree'] text-base text-white/50">
                Proven execution in B2B lead generation and industrial sales.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="shrink-0"
            >
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-['Figtree'] font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                See Our Work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        headline="Your Sector. Your Pipeline. Let's Build It."
        subtext="If your business operates in industrial manufacturing, engineering, precision components, automation, or EPC — MOTM is built for exactly this conversation."
        buttonLabel="Talk to MOTM"
      />
    </div>
  );
}