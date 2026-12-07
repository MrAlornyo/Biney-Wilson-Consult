import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/work', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/approach', label: 'Studio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparentHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        transparentHero
          ? 'bg-gradient-to-b from-[#081510]/85 via-[#081510]/40 to-transparent text-[#F5F3EF]'
          : 'bg-[#F5F3EF]/96 backdrop-blur-md text-[#171717] border-b border-[#B8B6B0]/45'
      }`}
    >
      <div
        className={`bwc-container flex items-center justify-between gap-6 lg:gap-8 transition-[height] duration-200 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Zone 1: BWC Logo & Business Identity */}
        <Link
          to="/"
          className="inline-flex items-center gap-3.5 font-display text-xl sm:text-2xl font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF5A]"
        >
          <img
            src="/assets/aistudio/Refined_Gold_BWC_Emblem-3_1335cbe7.webp"
            alt="BINEY WILSON CONSULT emblem"
            className={`object-cover border border-[#C9A24D]/65 shrink-0 transition-all duration-200 ${
              scrolled ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
            }`}
          />
          <span>BINEY WILSON CONSULT</span>
        </Link>

        {/* Zone 2: Concise Gallery Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 xl:gap-10">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[13px] font-sans font-medium uppercase tracking-[0.14em] whitespace-nowrap shrink-0 py-1.5 border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D38] ${
                  isActive
                    ? transparentHero
                      ? 'border-[#D4AF5A] text-[#D4AF5A]'
                      : 'border-[#1B4D38] text-[#1B4D38] font-semibold'
                    : transparentHero
                      ? 'border-transparent text-[#F5F3EF]/90 hover:text-white hover:border-[#D4AF5A]/65'
                      : 'border-transparent text-[#171717]/75 hover:text-[#171717] hover:border-[#1B4D38]/45'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Discreet Commission-Enquiry Link + Mobile Control */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/commission"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-sans font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF5A] ${
              transparentHero
                ? 'border-[#D4AF5A]/75 text-[#F5F3EF] hover:bg-[#D4AF5A] hover:text-[#0F261D]'
                : 'bg-[#1B4D38] border-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828]'
            }`}
          >
            Discuss a Commission
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 focus-visible:outline-2 focus-visible:outline-[#1B4D38]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F5F3EF] text-[#171717] border-t border-[#B8B6B0]/45 border-b border-[#B8B6B0]/60 px-6 py-7 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#D8D0C4]">
            <span className="text-xs font-sans uppercase tracking-[0.16em] text-[#1B4D38] font-semibold">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs uppercase tracking-[0.14em] text-[#171717] hover:text-[#1B4D38] focus-visible:outline-2 focus-visible:outline-[#1B4D38]"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `min-h-[48px] flex items-center text-base uppercase tracking-[0.12em] border-b border-[#D8D0C4]/70 ${
                    isActive ? 'text-[#1B4D38] font-semibold' : 'text-[#171717]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/insights"
              className={({ isActive }) =>
                `min-h-[48px] flex items-center text-base uppercase tracking-[0.12em] border-b border-[#D8D0C4]/70 ${
                  isActive ? 'text-[#1B4D38] font-semibold' : 'text-[#171717]'
                }`
              }
            >
              Journal
            </NavLink>
          </nav>
          <div className="pt-2">
            <Link
              to="/commission"
              className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828]"
            >
              Discuss a Commission
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
