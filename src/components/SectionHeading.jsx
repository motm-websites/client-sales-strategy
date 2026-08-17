import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle, alignment = 'left' }) {
  const alignClass =
    alignment === 'center'
      ? 'items-center text-center'
      : alignment === 'right'
      ? 'items-end text-right'
      : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 ${alignClass}`}
    >
      <h2
        className="font-display font-bold leading-tight tracking-[-0.02em] text-white"
        style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
      >
        {title}
      </h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: alignment === 'center' ? 'center' : alignment === 'right' ? 'right' : 'left' }}
        className="h-[3px] w-12 rounded-full bg-[#cd3e2d]"
      />

      {subtitle && (
        <p
          className="font-body font-normal leading-relaxed text-white/60 max-w-[65ch]"
          style={{ fontSize: '1.0625rem' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}