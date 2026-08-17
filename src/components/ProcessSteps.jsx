import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    name: 'Understanding Your Business',
    stage: 'Discovery / Onboarding',
    description:
      'Understand the client\'s business, target customers, current sales process, and gaps in lead generation and conversion to identify the right opportunities.',
  },
  {
    number: '02',
    name: 'Defining the Right Direction',
    stage: 'Strategy',
    description:
      'Define the right strategy by identifying ideal customers, building a targeted B2B lead generation approach, and aligning sales and marketing communication.',
  },
  {
    number: '03',
    name: 'Executing Across the Market',
    stage: 'Execution',
    description:
      'Execute strategy through multi-channel outreach, industrial marketing visibility, and consistent stakeholder engagement to generate real opportunities. Channels include calling, email, LinkedIn, WhatsApp, and direct visits.',
  },
  {
    number: '04',
    name: 'Continuous Improvement',
    stage: 'Optimization',
    description:
      'Track performance, improve conversion rates, strengthen the sales process, and build a predictable growth pipeline.',
  },
]

export default function ProcessSteps() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Desktop: horizontal layout with connecting lines */}
        <div className="hidden lg:block">
          {/* Connecting line layer */}
          <div className="relative">
            {/* Steps row */}
            <div className="grid grid-cols-4 gap-0 relative">
              {/* Background connector line */}
              <div
                className="absolute top-[28px] left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-px bg-[#cd3e2d]/20"
                aria-hidden="true"
              />

              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center px-6 relative"
                >
                  {/* Numbered circle */}
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-[#cd3e2d] border-2 border-[#cd3e2d] mb-6 shrink-0">
                    <span
                      className="font-bold text-white text-base leading-none"
                      style={{ fontFamily: 'Urbanist, sans-serif' }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Stage badge */}
                  <span
                    className="inline-block px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] font-semibold rounded-full border border-[#066aab]/40 text-[#066aab] bg-[#066aab]/10 mb-3"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {step.stage}
                  </span>

                  {/* Step name */}
                  <h3
                    className="text-white font-semibold text-lg leading-snug mb-3"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    {step.name}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-[#9ca3af] text-sm leading-relaxed max-w-[22ch] mx-auto"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical layout */}
        <div className="lg:hidden flex flex-col gap-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-5 relative"
            >
              {/* Left column: circle + vertical line */}
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#cd3e2d] border-2 border-[#cd3e2d] shrink-0 z-10">
                  <span
                    className="font-bold text-white text-sm leading-none"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    {step.number}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#cd3e2d]/20 mt-2 mb-2" aria-hidden="true" />
                )}
              </div>

              {/* Right column: content */}
              <div className={`pb-10 ${index === steps.length - 1 ? 'pb-0' : ''}`}>
                {/* Stage badge */}
                <span
                  className="inline-block px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] font-semibold rounded-full border border-[#066aab]/40 text-[#066aab] bg-[#066aab]/10 mb-3"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  {step.stage}
                </span>

                {/* Step name */}
                <h3
                  className="text-white font-semibold text-lg leading-snug mb-2"
                  style={{ fontFamily: 'Urbanist, sans-serif' }}
                >
                  {step.name}
                </h3>

                {/* Description */}
                <p
                  className="text-[#9ca3af] text-sm leading-relaxed"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}