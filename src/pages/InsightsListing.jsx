import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen } from 'lucide-react';
import { posts } from '../data/posts';
import InsightCard from '../components/InsightCard';

export default function InsightsListing() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = posts.map((p) => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#066aab] font-medium mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              MOTM Intelligence
            </span>
            <h1
              className="font-['Urbanist'] font-semibold tracking-[-0.02em] text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] text-white max-w-3xl"
            >
              Insights &amp; Perspectives
            </h1>
            <p
              className="mt-5 max-w-[60ch] text-base md:text-lg text-white/55 leading-relaxed font-['Figtree']"
            >
              Practical thinking on industrial sales, B2B lead generation, and
              building predictable growth systems for engineering and
              manufacturing companies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters + Search */}
      <section className="py-10 border-b border-white/[0.06] sticky top-0 z-20 bg-[#0a0a0a]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-['Figtree'] font-medium tracking-wide border transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-[#cd3e2d] border-[#cd3e2d] text-white'
                      : 'bg-transparent border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-sm font-['Figtree'] text-white placeholder-white/30 focus:outline-none focus:border-[#066aab]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <>
              <motion.p
                key={`${activeCategory}-${searchQuery}-count`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-xs font-['Figtree'] text-white/35 tracking-[0.15em] uppercase mb-10"
              >
                {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post, index) => (
                  <InsightCard key={post.slug} post={post} index={index} />
                ))}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center py-24"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl border border-white/[0.08] bg-white/[0.03] mb-6">
                <BookOpen className="w-7 h-7 text-white/20" />
              </div>
              <p className="font-['Urbanist'] text-xl font-semibold text-white/40 mb-2">
                No articles found
              </p>
              <p className="font-['Figtree'] text-sm text-white/25">
                Try a different category or search term.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-6 px-5 py-2 rounded-xl border border-white/10 text-sm font-['Figtree'] text-white/50 hover:border-white/25 hover:text-white/80 transition-all"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Bottom CTA strip */}
      <section className="border-t border-white/[0.06] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div>
              <span className="text-xs tracking-[0.18em] uppercase text-[#066aab] font-['Figtree'] font-medium">
                Ready to Build a Predictable Pipeline?
              </span>
              <h2 className="mt-3 font-['Urbanist'] font-semibold text-2xl md:text-3xl text-white tracking-[-0.01em]">
                Turn strategy into real outcomes.
              </h2>
              <p className="mt-2 text-white/45 font-['Figtree'] text-sm md:text-base max-w-[48ch] leading-relaxed">
                MOTM works as your embedded growth engine. If you manufacture or
                engineer industrial products and need a structured path to
                qualified opportunities, let's talk.
              </p>
            </div>
            <a
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#cd3e2d] hover:bg-[#b8351e] text-white font-['Figtree'] font-medium text-sm px-7 py-3.5 rounded-xl transition-colors duration-200 whitespace-nowrap"
            >
              Reach Out &amp; Connect
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}