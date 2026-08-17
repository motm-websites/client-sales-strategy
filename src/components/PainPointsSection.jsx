import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import SectionHeading from './SectionHeading'

const painPoints = [
  {
    id: 1,
    problem: "No consistent lead generation",
    explanation:
      "Growth is unpredictable and referral-dependent. Manufacturing companies need a structured outbound engine to build a pipeline they control, not one that depends on who happens to call next.",
  },
  {
    id: 2,
    problem: "Opportunities lost to weak follow-ups",
    explanation:
      "Deals stall not because the product is wrong, but because follow-up discipline breaks down. Without a system, warm prospects go cold and revenue walks out the door.",
  },
  {
    id: 3,
    problem: "Wrong targeting, wrong audience",
    explanation:
      "Reaching the wrong industries, companies, or contacts wastes sales effort and generates noise, not pipeline. Precision in targeting is the difference between activity and traction.",
  },
  {
    id: 4,
    problem: "Poor visibility in the right markets",
    explanation:
      "The right customers cannot find or trust the business. Without deliberate market visibility, even strong capabilities stay invisible to decision-makers who are actively looking.",
  },
  {
    id: 5,
    problem: "Activity without a structured sales system",
    explanation:
      "People are busy, calls are being made, emails are going out, but no system ties it together. Without structure, effort is scattered and results are impossible to repeat or scale.",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const rowVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

export default function PainPointsSection() {
  return (
    <section className="relative bg-[#0a0a0a] py-[120px] overflow-hidden">
      {/* Blueprint grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(205,62,45,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeading
          title="Problems We Fix"
          subtitle="These are the five growth blockers that hold most industrial and engineering businesses back. MOTM is built specifically to address each one."
          alignment="center"
        />

        <motion.div
          className="mt-16 flex flex-col gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {painPoints.map((point) => (
            <motion.div
              key={point.id}
              variants={rowVariants}
              className="group flex items-start gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-6 py-6 transition-colors duration-200 hover:border-[#cd3e2d]/30 hover:bg-white/[0.05] md:gap-8 md:px-8 md:py-7"
            >
              {/* Warning icon */}
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#cd3e2d]/25 bg-[#cd3e2d]/10">
                <AlertTriangle
                  className="h-5 w-5 text-[#cd3e2d]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>

              {/* Content */}
              <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-baseline md:gap-8">
                {/* Problem label */}
                <p className="font-display shrink-0 text-base font-semibold leading-snug text-white md:w-64 md:text-lg">
                  {point.problem}
                </p>

                {/* Hairline divider — visible only on md+ */}
                <div className="hidden shrink-0 self-stretch border-l border-white/[0.08] md:block" />

                {/* Explanation */}
                <p className="font-body text-sm leading-relaxed text-white/55 md:text-base md:leading-relaxed">
                  {point.explanation}
                </p>
              </div>

              {/* Row number — subtle telemetry */}
              <span className="ml-auto hidden shrink-0 self-center font-mono text-xs tabular-nums tracking-widest text-white/20 lg:block">
                {String(point.id).padStart(2, '0')}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom accent line */}
        <div className="mt-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/[0.06]" />
          <span className="font-body text-xs uppercase tracking-[0.2em] text-white/30">
            MOTM is built to resolve all five
          </span>
          <div className="h-px flex-1 bg-white/[0.06]" />
        </div>
      </div>
    </section>
  )
}