import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Work', to: '/work' },
  { label: 'Insights', to: '/insights' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navBg = scrolled
    ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/8 shadow-[0_2px_24px_rgba(0,0,0,0.4)]'
    : 'bg-transparent border-b border-transparent';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
        role="banner"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo / Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d] rounded-sm"
              aria-label="MOTM Technologies — Home"
            >
              <span
                className="flex items-center justify-center w-9 h-9 rounded-[6px] bg-[#cd3e2d] text-white font-bold text-sm tracking-widest select-none"
                aria-hidden="true"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                MOTM
              </span>
              <span
                className="text-white font-semibold text-[17px] tracking-[-0.01em] leading-none group-hover:text-[#cd3e2d] transition-colors duration-200"
                style={{ fontFamily: 'Urbanist, sans-serif' }}
              >
                Technologies
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    [
                      'relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d]',
                      isActive
                        ? 'text-[#cd3e2d]'
                        : 'text-white/70 hover:text-white',
                    ].join(' ')
                  }
                  style={{ fontFamily: 'Figtree, sans-serif' }}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#cd3e2d] rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#cd3e2d] text-white text-sm font-semibold tracking-wide hover:bg-[#b8351f] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                Reach Out &amp; Connect
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/8 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d]"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.nav
              key="mobile-drawer"
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-[72px] left-0 right-0 z-50 bg-[#0d0d0d]/98 backdrop-blur-lg border-b border-white/8 lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        [
                          'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d]',
                          isActive
                            ? 'text-[#cd3e2d] bg-[#cd3e2d]/10'
                            : 'text-white/70 hover:text-white hover:bg-white/6',
                        ].join(' ')
                      }
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#cd3e2d] flex-shrink-0" aria-hidden="true" />
                          )}
                          {!isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" aria-hidden="true" />
                          )}
                          {link.label}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}

                <div className="mt-4 pt-4 border-t border-white/8">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: navLinks.length * 0.05 + 0.05, duration: 0.2 }}
                  >
                    <Link
                      to="/contact"
                      className="flex items-center justify-center w-full px-6 py-3.5 rounded-xl bg-[#cd3e2d] text-white text-base font-semibold tracking-wide hover:bg-[#b8351f] active:scale-[0.99] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd3e2d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0d]"
                      style={{ fontFamily: 'Figtree, sans-serif' }}
                    >
                      Reach Out &amp; Connect
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}