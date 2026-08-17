import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import HeroSection from '../components/HeroSection';
import StatsBar from '../components/StatsBar';
import PainPointsSection from '../components/PainPointsSection';
import ProcessSteps from '../components/ProcessSteps';
import ServiceCard from '../components/ServiceCard';
import DifferentiatorsSection from '../components/DifferentiatorsSection';
import CaseStudyCard from '../components/CaseStudyCard';
import InsightCard from '../components/InsightCard';
import CTABanner from '../components/CTABanner';
import SectionHeading from '../components/SectionHeading';

import { services } from '../data/services';
import { caseStudies } from '../data/caseStudies';
import { posts } from '../data/posts';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const topFourDifferentiators = [0, 1, 2, 3];
  const latestPosts = posts.slice(0, 3);
  const caseStudyList = caseStudies.slice(0, 3);

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Stats Bar ── */}
      <StatsBar />

      {/* ── Pain Points ── */}
      <PainPointsSection />

      {/* ── How MOTM Works (Process Steps) ── */}
      <section className="py-[120px] lg:py-[160px] bg-[#0d0d0d]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <SectionHeading
              title="How MOTM Works"
              subtitle="A four-stage engagement that turns sales chaos into a predictable growth engine."
              alignment="center"
            />
          </motion.div>
          <div className="mt-16">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-[120px] lg:py-[160px] bg-[#0a0a0a]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <SectionHeading
              title="What We Do"
              subtitle="Every engagement is built on a structured system — from discovery through execution and continuous improvement."
              alignment="center"
            />
          </motion.div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
              >
                <ServiceCard
                  icon={service.icon}
                  name={service.name}
                  description={service.description}
                  stage={service.stage}
                  index={index}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={7}
            className="mt-12 flex justify-center"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-[#cd3e2d]/50 text-[#cd3e2d] hover:bg-[#cd3e2d]/10 transition-colors px-6 py-3 rounded-xl font-medium text-sm tracking-wide"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Differentiators (top 4) ── */}
      <DifferentiatorsSection limit={4} />

      {/* ── Case Studies ── */}
      <section className="py-[120px] lg:py-[160px] bg-[#0a0a0a]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <SectionHeading
              title="Real Results. Real Clients."
              subtitle="Structured growth systems delivering measurable outcomes across industrial and engineering sectors."
              alignment="center"
            />
          </motion.div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudyList.map((study, index) => (
              <motion.div
                key={study.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
              >
                <CaseStudyCard
                  title={study.title}
                  industry={study.industry}
                  challenge={study.challenge}
                  outcome={study.outcome}
                  imageKey={study.imageKey}
                  index={index}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={4}
            className="mt-12 flex justify-center"
          >
            <Link
              to="/work"
              className="inline-flex items-center gap-2 border border-[#066aab]/50 text-[#066aab] hover:bg-[#066aab]/10 transition-colors px-6 py-3 rounded-xl font-medium text-sm tracking-wide"
            >
              View All Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Insights Row ── */}
      <section className="py-[120px] lg:py-[160px] bg-[#0d0d0d]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
          >
            <SectionHeading
              title="From the Field"
              subtitle="Practical perspectives on industrial sales, B2B pipeline, and what actually works."
              alignment="left"
            />
            <Link
              to="/insights"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-medium text-[#cd3e2d] hover:text-[#d90a2c] transition-colors tracking-wide"
            >
              All Insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
              >
                <InsightCard post={post} index={index} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <CTABanner
        headline="Ready to Build a Pipeline That Actually Works?"
        subtext="Talk to MOTM about a structured growth system built for your industrial or engineering business."
        buttonLabel="Start the Conversation"
      />
    </main>
  );
}