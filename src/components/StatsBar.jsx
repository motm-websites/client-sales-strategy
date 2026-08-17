import { motion } from 'framer-motion';

const stats = [
  { value: '140+', label: 'Businesses Supported', isNumeric: true },
  { value: '100+', label: 'Strong Team of Engineers and Specialists', isNumeric: true },
  { descriptor: 'Proven', context: 'Execution in B2B Lead Generation and Industrial Sales', isNumeric: false },
  { descriptor: 'Transparent', context: 'Processes and Measurable Outcomes', isNumeric: false },
  { descriptor: 'Omnichannel Growth Support', context: 'Calling, Email, LinkedIn, WhatsApp, and Direct Visits', isNumeric: false },
  { descriptor: 'Strategy + Execution Partner', context: 'Not a Strategy-Only or Execution-Only Provider', isNumeric: false },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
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

export default function StatsBar() {
  return (
    <section className="w-full bg-[#0f0f0f] border-y border-[rgba(205,62,45,0.18)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[rgba(205,62,45,0.12)]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#0f0f0f] px-6 py-8 flex flex-col items-start justify-center gap-2 hover:bg-[rgba(205,62,45,0.06)] transition-colors duration-300 group"
            >
              {stat.isNumeric ? (
                <>
                  <span
                    className="font-['Figtree',sans-serif] font-bold text-[#cd3e2d] text-3xl sm:text-4xl tabular-nums leading-none tracking-tight"
                    aria-label={`${stat.value} ${stat.label}`}
                  >
                    {stat.value}
                  </span>
                  <span className="font-['Figtree',sans-serif] text-[13px] text-[rgba(255,255,255,0.55)] leading-snug tracking-wide uppercase">
                    {stat.label}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-['Figtree',sans-serif] font-bold text-[#cd3e2d] text-base sm:text-lg leading-tight">
                    {stat.descriptor}
                  </span>
                  <span className="font-['Figtree',sans-serif] text-[13px] text-[rgba(255,255,255,0.55)] leading-snug tracking-wide">
                    {stat.context}
                  </span>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}