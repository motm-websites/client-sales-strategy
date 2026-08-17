import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Zap, TrendingUp, Building2, Cpu, Wrench } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import { caseStudies } from '../data/caseStudies';
import { images } from '../data/images';

const industryIcons = {
  'EPC': Building2,
  'Precision': Wrench,
  'Automation': Cpu,
};

function getIndustryIcon(industry) {
  if (!industry) return Building2;
  const key = Object.keys(industryIcons).find(k => industry.includes(k));
  return key ? industryIcons[key] : Building2;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

function CaseImagePanel({ caseStudy, Icon }) {
  const imageKey = caseStudy.imageKey;
  const img = imageKey ? images[imageKey] : undefined;

  if (img) {
    return (
      <img
        src={img}
        alt={caseStudy.case_study_title || caseStudy.client}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#1a0f0f] to-[#0d0d0d] border border-[#cd3e2d]/20">
      <div className="w-16 h-16 rounded-xl border border-[#cd3e2d]/30 bg-[#cd3e2d]/10 flex items-center justify-center">
        <Icon className="w-8 h-8 text-[#cd3e2d]" />
      </div>
      <span className="text-xs tracking-[0.2em] uppercase text-[#666] font-['Figtree',sans-serif]">
        {caseStudy.industry}
      </span>
    </div>
  );
}

function CaseStudyBlock({ study, index }) {
  const isEven = index % 2 === 0;
  const Icon = getIndustryIcon(study.industry);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className="border border-[#1e1e1e] rounded-2xl overflow-hidden bg-[#0d0d0d]"
    >
      {/* Top band: image + industry badge */}
      <div className={`grid grid-cols-1 lg:grid-cols-2`}>
        {/* Image panel */}
        <div
          className={`h-64 lg:h-80 relative overflow-hidden ${isEven ? 'lg:order-first' : 'lg:order-last'}`}
        >
          <CaseImagePanel caseStudy={study} Icon={Icon} />
          {/* Industry badge overlay */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0a0a0a]/80 border border-[#cd3e2d]/40 text-[#cd3e2d] text-xs tracking-[0.15em] uppercase font-['Figtree',sans-serif] backdrop-blur-sm">
              <Icon className="w-3 h-3" />
              {study.industry}
            </span>
          </div>
        </div>

        {/* Title panel */}
        <div
          className={`p-8 lg:p-10 flex flex-col justify-center bg-[#0d0d0d] ${isEven ? 'lg:order-last' : 'lg:order-first'}`}
        >
          <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-['Figtree',sans-serif] mb-3">
            Case Study {String(index + 1).padStart(2, '0')}
          </span>
          <h2 className="font-['Urbanist',sans-serif] font-semibold text-white leading-tight text-2xl lg:text-3xl tracking-[-0.01em]">
            {study.case_study_title || study.client}
          </h2>
          <p className="mt-4 text-sm text-[#888] font-['Figtree',sans-serif] leading-relaxed">
            {study.client}
          </p>
        </div>
      </div>

      {/* Bottom: detail sections */}
      <div className="border-t border-[#1e1e1e] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1e1e1e]">
        {/* Challenge */}
        <div className="p-8 group">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 flex items-center justify-center">
              <Target className="w-3.5 h-3.5 text-[#cd3e2d]" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#555] font-['Figtree',sans-serif]">
              Challenge
            </span>
          </div>
          <p className="text-[#aaa] font-['Figtree',sans-serif] text-sm leading-relaxed">
            {study.challenge}
          </p>
        </div>

        {/* Approach */}
        <div className="p-8 group">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-[#cd3e2d]" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#555] font-['Figtree',sans-serif]">
              Approach
            </span>
          </div>
          <p className="text-[#aaa] font-['Figtree',sans-serif] text-sm leading-relaxed">
            {study.approach}
          </p>
        </div>

        {/* Outcome */}
        <div className="p-8 group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#cd3e2d]/5 to-transparent pointer-events-none" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-[#cd3e2d]/20 border border-[#cd3e2d]/40 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5 text-[#cd3e2d]" />
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-['Figtree',sans-serif]">
              Outcome
            </span>
          </div>
          <p className="text-white font-['Figtree',sans-serif] text-sm leading-relaxed font-medium">
            {study.outcome}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 mt-5 text-xs text-[#cd3e2d] hover:text-white font-['Figtree',sans-serif] tracking-[0.1em] uppercase transition-colors duration-200 group/link"
          >
            Get similar results
            <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Page Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#cd3e2d]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block text-xs tracking-[0.25em] uppercase text-[#cd3e2d] font-['Figtree',sans-serif] mb-4"
            >
              Client Work
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="font-['Urbanist',sans-serif] font-semibold text-white tracking-[-0.02em] leading-[1.05] text-[clamp(3rem,6vw,5.5rem)] max-w-3xl"
            >
              Results Built on<br />
              <span className="text-[#cd3e2d]">Real Execution</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={0.16}
              className="mt-6 max-w-[65ch] text-lg text-[#888] font-['Figtree',sans-serif] leading-relaxed"
            >
              MOTM works as an embedded growth engine inside each client's business. These case studies
              show what happens when structured strategy meets disciplined execution — in industrial,
              engineering, and precision manufacturing environments.
            </motion.p>
          </motion.div>

          {/* Divider with stat chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-14 pt-8 border-t border-[#1e1e1e] flex flex-wrap gap-6"
          >
            {[
              { value: '140+', label: 'Businesses Supported' },
              { value: '3', label: 'Industries Featured' },
              { value: '100%', label: 'Embedded Execution Model' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="text-2xl font-['Urbanist',sans-serif] font-semibold text-white tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs tracking-[0.1em] uppercase text-[#555] font-['Figtree',sans-serif]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Intro: Embedded Execution Approach */}
      <section className="py-16 px-4 border-t border-[#141414]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-['Figtree',sans-serif]">
                How We Work
              </span>
              <h2 className="mt-3 font-['Urbanist',sans-serif] font-semibold text-white text-[clamp(1.8rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
                Embedded. Not External.
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <p className="text-[#888] font-['Figtree',sans-serif] leading-relaxed text-base">
                Every engagement below started the same way: MOTM entered a business not as a vendor
                pitching deliverables, but as an internal growth engine. That means understanding the
                client's sales process, identifying the real gaps, building a targeted approach, and
                executing across every relevant channel. Calling, email, LinkedIn, WhatsApp, direct
                visits. The right accounts, the right decision-makers, with the right message.
              </p>
              <p className="mt-4 text-[#666] font-['Figtree',sans-serif] leading-relaxed text-base">
                The outcomes below are not marketing projections. They reflect what structured,
                accountable execution actually produces in industrial and engineering B2B environments.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Study Blocks */}
      <section className="py-16 px-4">
        <div className="max-w-[1280px] mx-auto space-y-10">
          {caseStudies.map((study, index) => (
            <CaseStudyBlock key={study.client || index} study={study} index={index} />
          ))}
        </div>
      </section>

      {/* Approach principles band */}
      <section className="py-20 px-4 border-t border-[#141414]">
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-['Figtree',sans-serif]">
              What Makes It Work
            </span>
            <h2 className="mt-3 font-['Urbanist',sans-serif] font-semibold text-white text-[clamp(1.8rem,3vw,2.8rem)] tracking-[-0.01em]">
              The Principles Behind Every Outcome
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Strategy First',
                body: 'Every engagement starts with identifying the right customers and the right channels before any outreach begins.',
              },
              {
                title: 'ABM Discipline',
                body: 'Not all accounts are equal. MOTM concentrates effort where it matters: high-value targets and real decision-makers.',
              },
              {
                title: '360° Execution',
                body: 'Coordinated outreach across calling, email, LinkedIn, WhatsApp, and direct visits — no gap left unfilled.',
              },
              {
                title: 'Measurable Outcomes',
                body: 'Transparent processes with pipeline metrics tracked at every stage, not activity vanity metrics.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                className="rounded-2xl border border-[#1e1e1e] bg-[#0d0d0d] p-7 hover:border-[#cd3e2d]/30 transition-colors duration-300"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#cd3e2d] mb-5" />
                <h3 className="font-['Urbanist',sans-serif] font-semibold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-[#777] font-['Figtree',sans-serif] text-sm leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        headline="Ready to Build a Predictable Pipeline?"
        subtext="Let MOTM become your embedded growth engine. Strategy, execution, and accountability built in from day one."
        buttonLabel="Start the Conversation"
      />
    </div>
  );
}