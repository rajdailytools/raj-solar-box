import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Heart,
  Info,
  Layers,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  bookmarksCount?: number;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenSearch,
  bookmarksCount = 0,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenSearch]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
      isActive
        ? 'bg-white/20 text-[#FFC928] shadow-inner'
        : 'text-white/90 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-40 px-2.5 sm:px-4 pt-2 sm:pt-2.5">
      <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-[20px] bg-gradient-to-r from-[#073B5C] via-[#06528A] to-[#0878D1] border border-[#38BDF8]/30 shadow-[0_10px_28px_-8px_rgba(7,59,92,0.55)]">
        <div className="flex items-center justify-between gap-2 px-3 sm:px-5 h-14 sm:h-16">
          {/* Left: Hamburger + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-lg"
              aria-label="RajSolarBox Home"
            >
              <Logo size="md" variant="dark" />
            </Link>
          </div>

          {/* Center: Desktop Primary Navigation (6 requested items, ZERO Countries) */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/tools" className={navLinkClass}>
              Tools
            </NavLink>
            <NavLink to="/categories" className={navLinkClass}>
              Categories
            </NavLink>
            <NavLink to="/guides" className={navLinkClass}>
              Guides
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/saved" className={navLinkClass}>
              Saved Tools
            </NavLink>
          </nav>

          {/* Right: Search, Saved Heart, Theme Toggle */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search solar tools and guides"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved solar tools${bookmarksCount > 0 ? ` (${bookmarksCount})` : ''}`}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/15 transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {bookmarksCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#FFC928] text-[#073B5C] text-[10px] font-extrabold leading-[15px] text-center tabular-nums shadow">
                  {bookmarksCount > 9 ? '9+' : bookmarksCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px] text-[#FFC928]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Drawer (ZERO Countries) */}
      {menuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-2xl overflow-hidden animate-fade-up">
          <div className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <Sun className="w-4 h-4 text-[#0878D1]" /> Home
              </Link>
              <Link
                to="/tools"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <Wrench className="w-4 h-4 text-[#16A765]" /> Tools
              </Link>
              <Link
                to="/categories"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <Layers className="w-4 h-4 text-[#7C3AED]" /> Categories
              </Link>
              <Link
                to="/guides"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <BookOpen className="w-4 h-4 text-[#F59E0B]" /> Guides
              </Link>
              <Link
                to="/about"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <Info className="w-4 h-4 text-[#06B6D4]" /> About
              </Link>
              <Link
                to="/saved"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#071426] text-sm font-bold text-[#102A43] dark:text-white"
              >
                <Heart className="w-4 h-4 text-[#FFC928]" /> Saved ({bookmarksCount})
              </Link>
            </div>

            <div className="pt-3 border-t border-[#D5E4F5] dark:border-[#1B3656] flex flex-wrap gap-3 text-xs font-semibold text-[#526B82] dark:text-[#8FB0CE]">
              <Link to="/about-founder" className="inline-flex items-center gap-1 hover:text-[#0878D1]">
                <UserCheck className="w-3.5 h-3.5" /> About Founder
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-1 hover:text-[#0878D1]">
                <Mail className="w-3.5 h-3.5" /> Contact
              </Link>
              <Link to="/privacy-policy" className="hover:text-[#0878D1]">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="hover:text-[#0878D1]">Terms</Link>
              <Link to="/disclaimer" className="hover:text-[#0878D1]">Disclaimer</Link>
              <a
                href="https://www.rajtoolbox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#16A765] font-bold hover:underline"
              >
                RajToolBox Network ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
