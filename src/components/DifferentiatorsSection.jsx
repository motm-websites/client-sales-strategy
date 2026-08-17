import { motion } from 'framer-motion';
import { Cpu, Target, Zap, Users, Radio, Eye, Award, TrendingUp } from 'lucide-react';
import SectionHeading from './SectionHeading';

const differentiators = [
  {
    icon: Cpu,
    title: 'Embedded Growth Engine',
    explanation:
      'Operates as an embedded internal growth engine, not as a detached external agency. Functions as part of your team with the accountability that comes with it.',
  },
  {
    icon: Award,
    title: 'Industrial Specialization',
    explanation:
      'Deep specialization in industrial and engineering B2B. Not a generic marketing or sales firm repurposed for manufacturing.',
  },
  {
    icon: Zap,
    title: 'Strategy and Execution',
    explanation:
      'Combines strategy AND execution in one engagement. Not strategy-only consulting that leaves you to figure out the implementation.',
  },
  {
    icon: Target,
    title: 'ABM-First Approach',
    explanation:
      'Focuses effort on high-value accounts and real decision-makers. Not volume spray. Not all customers are equal, so we prioritize the ones that matter most.',
  },
  {
    icon: Radio,
    title: 'Omnichannel Outreach',
    explanation:
      '360 degree outreach across calling, email, LinkedIn, WhatsApp, and direct visits. All channels coordinated with personalized communication, not scattered activity.',
  },
  {
    icon: Eye,
    title: 'Transparent Processes',
    explanation:
      'Transparent processes with measurable outcomes and accountability built in. You always know what is happening, why, and what it is producing.',
  },
  {
    icon: Users,
    title: 'Engineer-Led Team',
    explanation:
      'Team composed of engineers and specialists with domain credibility in industrial sectors. We speak the language of your buyers because we understand the products.',
  },
  {
    icon: TrendingUp,
    title: 'Predictable Growth',
    explanation:
      'Focused on sustainable, predictable growth. Not short-term lead bursts that fade. A structured system that builds pipeline you can rely on quarter after quarter.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function DifferentiatorsSection() {
  return (
    <section className="bg-[#0a0a0a] py-[120px] px-4 md:px-8 lg:px-16 relative overflow-hidden">
      {/* Blueprint grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(205,62,45,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(205,62,45,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <SectionHeading
          title="Why MOTM is Different"
          subtitle="Eight structural reasons why industrial and engineering companies choose an embedded growth partner over a generic agency."
          alignment="center"
        />

        <motion.div
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 hover:border-[#cd3e2d]/40 hover:bg-white/[0.05] transition-all duration-300 cursor-default"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 group-hover:bg-[#cd3e2d]/15 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-[#cd3e2d]" strokeWidth={1.75} />
                </div>

                {/* Index badge */}
                <div className="mt-5 mb-3 flex items-center gap-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#cd3e2d]/60 font-['Figtree',sans-serif]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 h-px bg-[#cd3e2d]/15" />
                </div>

                {/* Title */}
                <h3 className="font-['Urbanist',sans-serif] font-semibold text-[1.05rem] text-white leading-snug tracking-[-0.01em]">
                  {item.title}
                </h3>

                {/* Explanation */}
                <p className="mt-3 text-[0.875rem] text-white/50 leading-relaxed font-['Figtree',sans-serif] group-hover:text-white/65 transition-colors duration-300">
                  {item.explanation}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom accent line */}
        <div className="mt-16 flex items-center gap-4 justify-center">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#cd3e2d]/40" />
          <span className="text-[11px] tracking-[0.25em] uppercase text-white/25 font-['Figtree',sans-serif]">
            Embedded. Specialized. Accountable.
          </span>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#cd3e2d]/40" />
        </div>
      </div>
    </section>
  );
}