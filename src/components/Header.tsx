import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/tools', label: 'Solar Tools' },
  { to: '/#countries', label: 'Countries', isHash: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleCountriesClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('countries');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#countries');
    setTimeout(() => {
      const el = document.getElementById('countries');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5FAF5]/95 dark:bg-[#0B1710]/95 backdrop-blur-md border-b border-[#DCE8D8] dark:border-[#1E3A2A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-xl"
          aria-label="RajSolarBox Home"
        >
          <Logo size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) =>
            item.isHash ? (
              <button
                key={item.to}
                type="button"
                onClick={handleCountriesClick}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  location.pathname.startsWith('/country/')
                    ? 'text-[#14532D] dark:text-[#34D399] font-semibold'
                    : 'text-[#64756E] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                }`}
              >
                {item.label}
              </button>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#14532D] dark:text-[#34D399] font-semibold'
                      : 'text-[#64756E] dark:text-[#97B09F] hover:text-[#14532D] dark:hover:text-[#EFF7F1]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* RajToolBox-style rounded icon action buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search solar calculators and tools"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-xs flex items-center justify-center text-[#14532D] dark:text-[#34D399] hover:border-[#059669] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-xs flex items-center justify-center text-[#14532D] dark:text-[#EAB308] hover:border-[#059669] hover:bg-[#F5FAF5] dark:hover:bg-[#173022] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE8D8] dark:border-[#1E3A2A] shadow-xs flex items-center justify-center text-[#193326] dark:text-[#EFF7F1] hover:border-[#059669] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#DCE8D8] dark:border-[#1E3A2A] bg-white dark:bg-[#0F1E15] px-4 py-4 shadow-lg"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) =>
              item.isHash ? (
                <button
                  key={item.to}
                  type="button"
                  onClick={handleCountriesClick}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    location.pathname.startsWith('/country/')
                      ? 'bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] font-semibold'
                      : 'text-[#193326] dark:text-[#EFF7F1] hover:bg-[#F5FAF5] dark:hover:bg-[#173022]'
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] font-semibold'
                        : 'text-[#193326] dark:text-[#EFF7F1] hover:bg-[#F5FAF5] dark:hover:bg-[#173022]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <div className="border-t border-[#DCE8D8] dark:border-[#1E3A2A] my-2 pt-2 flex flex-wrap gap-x-4 gap-y-2 px-3.5 text-xs text-[#64756E] dark:text-[#97B09F]">
              <Link to="/privacy-policy" onClick={() => setMobileOpen(false)} className="hover:text-[#14532D] dark:hover:text-[#34D399]">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" onClick={() => setMobileOpen(false)} className="hover:text-[#14532D] dark:hover:text-[#34D399]">
                Terms
              </Link>
              <Link to="/disclaimer" onClick={() => setMobileOpen(false)} className="hover:text-[#14532D] dark:hover:text-[#34D399]">
                Disclaimer
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
