import { motion } from 'framer-motion';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { images } from '../data/images';

export default function CaseStudyCard({ title, industry, challenge, outcome, imageKey, index = 0 }) {
  const image = imageKey ? images[imageKey] : undefined;

  const truncate = (text, maxLength = 120) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trimEnd() + '...';
  };

  const slug = title
    ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    : 'case-study';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-[#cd3e2d]/40 transition-colors duration-300"
    >
      {/* Image area */}
      <div className="relative w-full h-48 overflow-hidden bg-[#111111]">
        {image ? (
          <img
            src={image}
            alt={title || 'Case study'}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#111111] via-[#161616] to-[#0f0f0f] border-b border-white/5">
            {/* Blueprint grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(205,62,45,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(205,62,45,0.4) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <Building2 className="relative z-10 h-10 w-10 text-[#cd3e2d]/60" />
            <span className="relative z-10 mt-3 text-xs tracking-[0.18em] uppercase text-white/20 font-['Figtree',sans-serif]">
              Case Study
            </span>
          </div>
        )}

        {/* Industry badge */}
        {industry && (
          <div className="absolute top-3 left-3 z-20">
            <span className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase bg-[#066aab] text-white font-['Figtree',sans-serif]">
              {industry}
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Title */}
        {title && (
          <h3 className="font-['Urbanist',sans-serif] font-semibold text-white text-lg leading-snug tracking-[-0.01em] group-hover:text-[#cd3e2d] transition-colors duration-200">
            {title}
          </h3>
        )}

        {/* Challenge */}
        {challenge && (
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-['Figtree',sans-serif] font-medium">
              Challenge
            </span>
            <p className="mt-1 text-sm text-white/55 leading-relaxed font-['Figtree',sans-serif]">
              {truncate(challenge, 130)}
            </p>
          </div>
        )}

        {/* Outcome highlight */}
        {outcome && (
          <div className="rounded-xl border border-[#cd3e2d]/25 bg-[#cd3e2d]/[0.07] px-4 py-3">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#cd3e2d]/70 font-['Figtree',sans-serif] font-semibold">
              Outcome
            </span>
            <p className="mt-1 text-sm text-[#cd3e2d] font-semibold leading-snug font-['Figtree',sans-serif]">
              {outcome}
            </p>
          </div>
        )}

        {/* CTA link */}
        <div className="mt-auto pt-2">
          <Link
            to={`/work#${slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-[#cd3e2d] transition-colors duration-200 font-['Figtree',sans-serif] group/link"
            aria-label={`Read case study: ${title}`}
          >
            <span>Read Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}