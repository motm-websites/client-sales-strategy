import { motion } from 'framer-motion';
import { MapPin, Users, Target, TrendingUp, Shield, Zap, Award, BarChart2, Globe } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DifferentiatorsSection from '../components/DifferentiatorsSection';
import CTABanner from '../components/CTABanner';
import StatsBar from '../components/StatsBar';
import { images } from '../data/images';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

function TeamImagePanel() {
  if (images.aboutTeam) {
    return (
      <img
        src={images.aboutTeam}
        alt="MOTM Technologies team of engineers and specialists"
        loading="lazy"
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#111111] border border-[#cd3e2d]/20 rounded-2xl min-h-[360px]">
      <Users className="w-16 h-16 text-[#cd3e2d] mb-4 opacity-60" />
      <span
        className="text-xs tracking-[0.18em] uppercase text-[#888] font-medium"
        style={{ fontFamily: 'Figtree, sans-serif' }}
      >
        Engineers &amp; Specialists
      </span>
    </div>
  );
}

const operatingPillars = [
  {
    icon: Target,
    title: 'Embedded, Not External',
    body: 'We join your operation as an internal growth engine. Our targets are your targets. We measure what you measure and are accountable for the same outcomes.',
  },
  {
    icon: BarChart2,
    title: 'Strategy Meets Execution',
    body: 'Most firms hand you a plan and leave. We build the plan and run it, from ICP definition through multi-channel outreach, follow-up management, and pipeline reporting.',
  },
  {
    icon: Shield,
    title: 'Transparent by Default',
    body: 'Every campaign, every touchpoint, every conversion rate is visible. No black boxes. Accountability is a structural feature of how we work, not a promise we make.',
  },
  {
    icon: TrendingUp,
    title: 'Built for Predictability',
    body: 'Referral dependency creates fragile pipelines. We build the systems that make lead flow consistent, measurable, and increasingly self-reinforcing over time.',
  },
];

export default function About() {
  return (
    <main className="bg-[#0a0a0a] text-[#f0f0f0] min-h-screen">
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        {/* Blueprint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#cd3e2d 1px, transparent 1px), linear-gradient(90deg, #cd3e2d 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#cd3e2d]/6 blur-[120px] pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-6 md:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span
              className="text-xs tracking-[0.22em] uppercase text-[#cd3e2d] font-medium"
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              Who We Are
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-5 font-bold leading-[1.04] tracking-[-0.02em] text-[clamp(3rem,6vw,6rem)] max-w-4xl"
            style={{ fontFamily: 'Urbanist, sans-serif' }}
          >
            The Growth Engine Inside Your Business
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-6 max-w-[62ch] text-lg text-[#aaa] leading-relaxed"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            MOTM Technologies is a B2B growth partner for engineering and manufacturing companies. We combine strategy, execution, industrial sales expertise, and omnichannel outreach to build pipelines that are predictable, not accidental.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-3 max-w-[62ch] text-base text-[#888] leading-relaxed"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            Many businesses have potential. Few build the systems to convert it into consistent, measurable growth.
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar />

      {/* Company Description + Team Image */}
      <section className="py-24 md:py-36">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <SectionHeading
                title="Not a Vendor. A Partner."
                subtitle="What makes MOTM structurally different from an agency."
                alignment="left"
              />
              <div
                className="mt-8 space-y-5 text-[#bbb] leading-relaxed text-base"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <p>
                  Most growth firms operate at arm's length: they pitch a package, deliver a report, and move on. MOTM operates differently by design. We join your team as an embedded growth engine, with full context on your customers, your process, and your gaps.
                </p>
                <p>
                  We specialize in industrial and engineering B2B. Not as a vertical we occasionally serve, but as the precise domain where every engagement lives. That depth gives us the credibility to have real conversations with technical buyers and the pattern recognition to identify the right accounts faster.
                </p>
                <p>
                  We cover strategy through to execution. That means defining your ICP, building the outreach playbook, running multi-channel campaigns across calling, email, LinkedIn, WhatsApp, and direct visits, and managing follow-ups with the discipline that turns interest into qualified pipeline.
                </p>
                <p>
                  Accountability is structural, not rhetorical. Transparent processes and measurable outcomes are the foundation of how we operate, not a benefit we advertise.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="w-8 h-[2px] bg-[#cd3e2d]" />
                <span
                  className="text-sm tracking-[0.14em] uppercase text-[#cd3e2d] font-medium"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  Embedded Growth Partner
                </span>
              </div>
            </motion.div>

            {/* Team Image */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="rounded-2xl overflow-hidden border border-[#cd3e2d]/15 min-h-[360px] bg-[#111111]"
            >
              <TeamImagePanel />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operating Model */}
      <section className="py-24 md:py-36 bg-[#0d0d0d] relative">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#066aab 1px, transparent 1px), linear-gradient(90deg, #066aab 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="relative max-w-[1280px] mx-auto px-6 md:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <SectionHeading
              title="How We Actually Operate"
              subtitle="The embedded model, explained plainly."
              alignment="center"
            />
          </motion.div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {operatingPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={index}
                  className="rounded-2xl border border-[#ffffff08] bg-[#111111] p-8 hover:border-[#cd3e2d]/30 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#cd3e2d]/10 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#cd3e2d]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#f0f0f0] leading-snug mb-3"
                    style={{ fontFamily: 'Urbanist, sans-serif' }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="text-sm text-[#888] leading-relaxed"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    {pillar.body}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Embedded vs Agency comparison */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="mt-16 rounded-2xl border border-[#ffffff08] bg-[#111111] overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ffffff08]">
              {/* Agency column */}
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#555]" />
                  <span
                    className="text-xs tracking-[0.18em] uppercase text-[#666] font-medium"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    Typical Agency Model
                  </span>
                </div>
                <ul
                  className="space-y-3 text-sm text-[#666]"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  {[
                    'Delivers a strategy deck, not execution',
                    'Operates outside your team and processes',
                    'Generic playbooks across industries',
                    'Success metrics are often vanity metrics',
                    'Accountability fades after the retainer starts',
                    'Limited follow-up discipline',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-[#444]">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* MOTM column */}
              <div className="p-8 md:p-10 bg-[#0f0f0f]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#cd3e2d]" />
                  <span
                    className="text-xs tracking-[0.18em] uppercase text-[#cd3e2d] font-medium"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    MOTM Embedded Model
                  </span>
                </div>
                <ul
                  className="space-y-3 text-sm text-[#bbb]"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  {[
                    'Strategy built and executed by the same team',
                    'Functions as your internal growth engine',
                    'Deep industrial and engineering specialization',
                    'Measurable outcomes: qualified pipeline, conversion rates',
                    'Transparent processes with built-in accountability',
                    'Structured follow-up management at every stage',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-[#cd3e2d]">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Differentiators */}
      <DifferentiatorsSection />

      {/* Location and Company Identity */}
      <section className="py-24 md:py-36 bg-[#0a0a0a]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Identity block */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <SectionHeading
                title="Based in Pune. Built for Industrial India."
                subtitle="Engineering and manufacturing B2B expertise, delivered from the heart of India's industrial corridor."
                alignment="left"
              />
              <div
                className="mt-8 space-y-4 text-[#bbb] text-base leading-relaxed"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <p>
                  MOTM Technologies is headquartered in Pune, one of India's most active hubs for engineering product companies, precision manufacturing, automation, and industrial MNCs. That geography is not incidental. It gives us direct access to the decision-makers, OEMs, and supply chains that our clients need to reach.
                </p>
                <p>
                  Our team is composed of engineers and sales specialists who understand industrial buying behaviour, technical product categories, and the longer sales cycles that define B2B manufacturing relationships. We do not translate our expertise from other sectors. This is where we work, and this is what we know.
                </p>
              </div>

              <div className="mt-10 flex items-start gap-4 rounded-2xl border border-[#ffffff08] bg-[#111111] p-6">
                <div className="w-10 h-10 rounded-xl bg-[#cd3e2d]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#cd3e2d]" />
                </div>
                <div>
                  <div
                    className="text-xs tracking-[0.16em] uppercase text-[#cd3e2d] font-medium mb-2"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    Office Address
                  </div>
                  <address
                    className="text-sm text-[#888] not-italic leading-relaxed"
                    style={{ fontFamily: 'Figtree, sans-serif' }}
                  >
                    Beside Mahindra Showroom, First Floor,
                    <br />
                    Reality Warehousing Pvt Ltd,
                    <br />
                    Gat No.-1337/1, Pune-Nagar Road,
                    <br />
                    Wagholi, Pune-412207, India
                  </address>
                </div>
              </div>
            </motion.div>

            {/* Focus areas */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
            >
              <div
                className="text-xs tracking-[0.18em] uppercase text-[#666] font-medium mb-6"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                Industries We Serve
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Industrial Manufacturing', icon: Zap },
                  { label: 'Engineering Products', icon: Award },
                  { label: 'Precision Components', icon: Target },
                  { label: 'Industrial Automation (Premium Segment)', icon: Globe },
                  { label: 'EPC — Engineering, Procurement, Construction', icon: BarChart2 },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={index * 0.5}
                      className="flex items-center gap-4 rounded-xl border border-[#ffffff06] bg-[#111111] px-5 py-4 hover:border-[#cd3e2d]/20 transition-colors duration-300"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#cd3e2d]/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#cd3e2d]" />
                      </div>
                      <span
                        className="text-sm font-medium text-[#ccc]"
                        style={{ fontFamily: 'Figtree, sans-serif' }}
                      >
                        {item.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-[#066aab]/20 bg-[#066aab]/5 p-6">
                <div
                  className="text-xs tracking-[0.16em] uppercase text-[#066aab] font-medium mb-3"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  Our Reach
                </div>
                <p
                  className="text-sm text-[#888] leading-relaxed"
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  360 degree omnichannel outreach covers calling, email, LinkedIn, WhatsApp, and direct visits. Every channel coordinated, every touchpoint tracked, every follow-up managed with system-level discipline.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        headline="Ready to Build Predictable Pipeline?"
        subtext="Join 140+ businesses that have moved beyond referral dependency with MOTM's embedded growth engine."
        buttonLabel="Reach Out and Connect"
      />
    </main>
  );
}