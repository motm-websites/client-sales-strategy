import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, MessageCircle, Users, CheckCircle2, Target, Zap, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProcessSteps from '../components/ProcessSteps';
import PainPointsSection from '../components/PainPointsSection';
import CTABanner from '../components/CTABanner';
import { services } from '../data/services';
import { images } from '../data/images';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const channels = [
  {
    icon: Phone,
    label: 'Cold Calling',
    description: 'Direct, structured calling to engage decision-makers and qualify opportunities before competitors do.',
  },
  {
    icon: Mail,
    label: 'Email Outreach',
    description: 'Personalized email sequences built around the prospect\'s industry, pain points, and buying context.',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    description: 'Targeted connection and content strategy to reach senior stakeholders in industrial and engineering sectors.',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    description: 'Relationship-appropriate follow-up and communication that meets prospects where they actually respond.',
  },
  {
    icon: Users,
    label: 'Direct Visits',
    description: 'On-site engagement at client facilities, manufacturing plants, and industry events for high-value accounts.',
  },
];

const abmPoints = [
  {
    icon: Target,
    title: 'Dream Account Identification',
    body: 'MOTM builds a precise shortlist of companies that represent the highest-value opportunities for your business, filtered by industry, size, buying potential, and strategic fit.',
  },
  {
    icon: CheckCircle2,
    title: 'Decision-Maker Mapping',
    body: 'Every account is mapped to the real people who buy: technical leads, procurement heads, plant managers, and CXOs. No generic contact blasts.',
  },
  {
    icon: Zap,
    title: 'Focused Effort Over Volume Spray',
    body: 'ABM concentrates resources on accounts most likely to convert at the right deal size, instead of spreading outreach thin across low-fit prospects.',
  },
  {
    icon: ArrowRight,
    title: 'Coordinated Multi-Channel Penetration',
    body: 'Each target account receives a coordinated sequence across calling, email, LinkedIn, WhatsApp, and direct visits, building familiarity and trust systematically.',
  },
];

function ServiceCard({ service, index }) {
  const imageKey = service.imageKey;
  const img = imageKey && images[imageKey] ? images[imageKey] : null;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#cd3e2d]/40 transition-colors duration-300 flex flex-col gap-4"
    >
      {img ? (
        <img src={img} alt={service.name} loading="lazy" className="w-full h-40 object-cover rounded-xl mb-2" />
      ) : (
        <div className="w-full h-40 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 flex items-center justify-center mb-2">
          <span className="text-[#cd3e2d] font-mono text-xs uppercase tracking-widest opacity-60">
            {service.stage || 'Service'}
          </span>
        </div>
      )}
      {service.stage && (
        <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-[#066aab] border border-[#066aab]/30 rounded-full px-3 py-1 self-start">
          {service.stage}
        </span>
      )}
      <h3 className="font-display font-bold text-xl text-white leading-snug">{service.name}</h3>
      <p className="text-gray-400 leading-relaxed text-sm flex-1">{service.description}</p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      {/* Page Hero */}
      <section className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
        {/* Background texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#cd3e2d]/8 via-transparent to-transparent pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span className="text-[10px] tracking-[0.25em] uppercase font-mono text-[#cd3e2d] mb-5 block">
              What We Do
            </span>
            <h1
              className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-white mb-6"
              style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}
            >
              Our Services
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-[60ch]">
              MOTM combines strategy and execution in one embedded growth engine. We do not hand you a playbook and walk away. We build the system, run the outreach, and stay accountable for results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro: Strategy + Execution Model */}
      <section className="py-20 md:py-28 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionHeading
                title="Strategy Meets Execution"
                subtitle="Most growth problems are not a strategy problem or an execution problem in isolation. They are a gap between the two. MOTM closes that gap."
                alignment="left"
              />
              <p className="mt-6 text-gray-400 leading-relaxed">
                We operate as an embedded internal growth engine inside your business. That means we understand your product, your customers, and your sales dynamics as deeply as your own team does. Every strategy we define, we execute. Every campaign we launch, we measure and refine.
              </p>
              <p className="mt-4 text-gray-400 leading-relaxed">
                Our model is built specifically for industrial and engineering companies where the sales cycle is complex, the buyer is technical, and relationships drive decisions. Generic sales agencies do not survive in this environment. MOTM was built for it.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 bg-[#cd3e2d] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#b8351f] transition-colors text-sm"
              >
                Reach Out and Connect <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: '140+', label: 'Businesses Supported' },
                { value: '100+', label: 'Team of Engineers and Specialists' },
                { value: 'ABM-First', label: 'Targeting Approach' },
                { value: '360°', label: 'Omnichannel Outreach' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col gap-2"
                >
                  <span className="font-mono font-bold text-[#cd3e2d] text-2xl tabular-nums">{stat.value}</span>
                  <span className="text-gray-400 text-sm leading-snug">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Steps: 4 Engagement Stages */}
      <section className="py-20 md:py-28 border-t border-white/5 bg-[#0d0d0d]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <SectionHeading
              title="How We Engage"
              subtitle="Four structured stages from discovery to continuous improvement. Every engagement follows this sequence, with accountability at each step."
              alignment="center"
            />
          </motion.div>
          <ProcessSteps />
        </div>
      </section>

      {/* Full Service Card Grid: all 6 services */}
      <section className="py-20 md:py-28 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <SectionHeading
              title="Full Service Scope"
              subtitle="From discovery through optimization, each service area is designed to remove a specific growth bottleneck for industrial and engineering businesses."
              alignment="center"
            />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.name} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <PainPointsSection />

      {/* ABM Deep-Dive */}
      <section className="py-20 md:py-28 border-t border-white/5 bg-[#0d0d0d]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <SectionHeading
              title="Account-Based Marketing"
              subtitle="Not all customers are equal. MOTM concentrates effort on the accounts that matter most, using a structured ABM approach built for industrial B2B."
              alignment="center"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {abmPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#cd3e2d]/40 transition-colors duration-300"
                >
                  <Icon className="w-7 h-7 text-[#cd3e2d] mb-5" />
                  <h3 className="font-display font-bold text-lg text-white mb-3">{point.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{point.body}</p>
                </motion.div>
              );
            })}
          </div>

          {/* ABM callout */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-[#066aab]/30 bg-[#066aab]/5 p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            <div className="max-w-xl">
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-[#066aab] block mb-3">
                ABM in Practice
              </span>
              <h3 className="font-display font-bold text-2xl text-white mb-3 leading-snug">
                MOTM's ABM approach served a premium automation company seeking targeted account penetration aligned with its premium brand position.
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Standard broad outreach was insufficient for their positioning and complex B2B environment. MOTM deployed a focused ABM-led strategy targeting the right accounts and the right decision-makers, with coordinated outreach across every relevant channel.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#cd3e2d] text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-[#b8351f] transition-colors text-sm whitespace-nowrap"
            >
              Explore ABM for Your Business <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Omnichannel Outreach Channels */}
      <section className="py-20 md:py-28 border-t border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <SectionHeading
              title="360° Omnichannel Outreach"
              subtitle="Meeting decision-makers on every channel they use, with coordinated and personalized communication at each touchpoint."
              alignment="center"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <motion.div
                  key={channel.label}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col gap-4 hover:border-[#cd3e2d]/40 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#cd3e2d]/10 border border-[#cd3e2d]/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#cd3e2d]" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">{channel.label}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{channel.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Channel coordination note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 rounded-2xl border border-white/5 bg-white/[0.02] px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <div className="w-2 h-2 rounded-full bg-[#cd3e2d] shrink-0" />
            <p className="text-gray-400 text-sm leading-relaxed">
              All five channels are coordinated under a single outreach sequence per account. No channel operates in isolation. This coordination is what turns isolated touchpoints into a recognizable, trust-building presence with the decision-maker.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        headline="Ready to Build Predictable Growth?"
        subtext="Talk to MOTM about replacing unpredictable pipelines with a structured, omnichannel growth system built for industrial B2B."
        buttonLabel="Reach Out and Connect"
      />
    </main>
  );
}