import { motion } from 'framer-motion';

export default function ServiceCard({ icon: Icon, name, description, stage, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#066aab]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(6,106,171,0.18)] flex flex-col gap-5"
    >
      {stage && (
        <span className="absolute top-6 right-6 inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.18em] uppercase border border-[#cd3e2d]/30 text-[#cd3e2d] bg-[#cd3e2d]/08 bg-[rgba(205,62,45,0.08)] select-none">
          {stage}
        </span>
      )}

      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#cd3e2d] flex items-center justify-center shadow-[0_0_0_4px_rgba(205,62,45,0.15)]">
        {Icon && <Icon className="w-5 h-5 text-white" strokeWidth={2} />}
      </div>

      <div className="flex flex-col gap-3 flex-1">
        <h3
          className="text-lg leading-snug text-white"
          style={{ fontFamily: "'Urbanist', sans-serif", fontWeight: 600 }}
        >
          {name}
        </h3>
        <p
          className="text-[15px] leading-relaxed text-white/60"
          style={{ fontFamily: "'Figtree', sans-serif", fontWeight: 400 }}
        >
          {description}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(6,106,171,0.04) 0%, rgba(205,62,45,0.03) 100%)',
        }}
      />
    </motion.div>
  );
}