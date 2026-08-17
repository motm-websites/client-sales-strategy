import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight } from 'lucide-react';

export default function InsightCard({ post, index = 0 }) {
  const { slug, title, excerpt, date, category, readTime, icon: Icon } = post;

  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/4 overflow-hidden hover:border-[#cd3e2d]/30 transition-colors duration-300"
      style={{ background: 'rgba(255,255,255,0.04)' }}
    >
      {/* Icon panel */}
      <div
        className="flex items-center justify-center h-40 w-full shrink-0"
        style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        {Icon ? (
          <div
            className="flex items-center justify-center w-16 h-16 rounded-xl"
            style={{ background: 'rgba(205,62,45,0.12)', border: '1px solid rgba(205,62,45,0.25)' }}
          >
            <Icon className="w-8 h-8" style={{ color: '#cd3e2d' }} aria-hidden="true" />
          </div>
        ) : (
          <div
            className="flex items-center justify-center w-16 h-16 rounded-xl"
            style={{ background: 'rgba(205,62,45,0.08)', border: '1px solid rgba(205,62,45,0.18)' }}
          >
            <span
              className="text-2xl font-bold font-urbanist"
              style={{ color: '#cd3e2d' }}
              aria-hidden="true"
            >
              M
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        {/* Category badge */}
        {category && (
          <span
            className="self-start inline-block mb-4 px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase"
            style={{
              background: 'rgba(6,106,171,0.15)',
              border: '1px solid rgba(6,106,171,0.3)',
              color: '#066aab',
              fontFamily: 'Figtree, sans-serif',
              letterSpacing: '0.12em',
            }}
          >
            {category}
          </span>
        )}

        {/* Title */}
        <h3
          className="text-lg font-semibold leading-snug mb-3 group-hover:text-[#cd3e2d] transition-colors duration-200"
          style={{
            fontFamily: 'Urbanist, sans-serif',
            color: '#f5f5f5',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>

        {/* Excerpt */}
        {excerpt && (
          <p
            className="text-sm leading-relaxed mb-5 flex-1"
            style={{
              fontFamily: 'Figtree, sans-serif',
              color: 'rgba(245,245,245,0.55)',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {excerpt}
          </p>
        )}

        {/* Meta row */}
        <div
          className="flex items-center gap-4 mb-5 text-xs"
          style={{ fontFamily: 'Figtree, sans-serif', color: 'rgba(245,245,245,0.38)' }}
        >
          {formattedDate && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={date}>{formattedDate}</time>
            </span>
          )}
          {readTime && (
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{readTime}</span>
            </span>
          )}
        </div>

        {/* Read More link */}
        <Link
          to={`/insights/${slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium mt-auto transition-colors duration-200"
          style={{
            fontFamily: 'Figtree, sans-serif',
            color: '#cd3e2d',
          }}
          aria-label={`Read more about ${title}`}
        >
          Read More
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}