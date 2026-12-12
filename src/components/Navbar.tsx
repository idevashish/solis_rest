import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Signatures', href: '#signatures' },
  { label: 'Craft', href: '#timeline' },
  { label: 'Atmosphere', href: '#atmosphere' },
  { label: 'Menu', href: '#menu' },
  { label: 'Chef', href: '#chef' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#140F0C]/88 backdrop-blur-md border-b border-[rgba(244,237,226,0.12)] py-3.5'
          : 'bg-gradient-to-b from-[#140F0C]/80 via-[#140F0C]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#F4EDE2] focus-visible:outline-2"
          aria-label="SOLIS Home"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#C85A32] transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-2xl font-semibold tracking-[0.18em] uppercase">
            Solis
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#F4EDE2]/80 transition-colors duration-200 hover:text-[#C9A46B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#C9A46B]/50 bg-[#C85A32] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EDE2] transition-all duration-300 hover:bg-[#DF6C42] hover:border-[#C9A46B]"
          >
            Reserve
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-[rgba(244,237,226,0.2)] bg-[#1E1713]/80 p-2.5 text-[#F4EDE2] transition-colors hover:border-[#C9A46B]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-[rgba(244,237,226,0.14)] bg-[#140F0C]/98 backdrop-blur-lg px-6 pb-8 pt-4"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[rgba(244,237,226,0.08)] py-2.5 font-display text-2xl text-[#F4EDE2] transition-colors hover:text-[#C9A46B]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-[#C85A32] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EDE2]"
              >
                Reserve Your Table
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
