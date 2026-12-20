import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Logo } from './Logo';
import { TOOL_CATEGORIES } from '../data/tools';
import { COUNTRIES } from '../data/countries';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-14 bg-[#073B5C] dark:bg-[#040E1B] text-[#DCE9F5] border-t border-[#0878D1]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-28 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <Logo size="md" variant="dark" />
            </Link>
            <p className="text-sm text-[#B8D0E6] leading-relaxed">
              Power Your Future. Calculate Smarter. Free international solar calculators and tools
              for system sizing, battery backup, inverters, costs, savings and ROI.
            </p>
            <div className="pt-1 text-xs text-[#9CC0DE] space-y-1">
              <p>
                Part of the <strong className="text-white">RajToolBox Network</strong>
              </p>
              <p>
                Founder &amp; Owner: <strong className="text-white">Raj Singh Sengar</strong>
              </p>
            </div>
            <a
              href="https://rajsolarbox.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFC928] hover:text-[#FEF08A] transition-colors"
            >
              Read solar guides on RajSolarBox.info
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Solar Categories
            </h3>
            <ul className="space-y-2 text-sm text-[#B8D0E6]">
              {TOOL_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-[#FFC928] transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories"
                  className="text-[#38BDF8] font-bold hover:text-[#FFC928] transition-colors"
                >
                  View All 15 Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Supported Countries
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#B8D0E6]">
              {COUNTRIES.map((country) => (
                <li key={country.code}>
                  <Link
                    to={`/country/${country.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC928] transition-colors"
                  >
                    <span className="text-sm leading-none">{country.flag}</span>
                    <span>{country.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/countries"
              className="inline-block mt-3 text-sm font-bold text-[#38BDF8] hover:text-[#FFC928] transition-colors"
            >
              Explore Countries Hub →
            </Link>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Platform &amp; Policies
            </h3>
            <ul className="space-y-2 text-sm text-[#B8D0E6]">
              <li>
                <Link to="/tools" className="hover:text-[#FFC928] transition-colors">
                  All Solar Calculators
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#FFC928] transition-colors">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFC928] transition-colors">
                  About RajSolarBox
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFC928] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#FFC928] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#FFC928] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#FFC928] transition-colors">
                  Calculation Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CC0DE]">
          <p>© {year} RajSolarBox (rajsolarbox.online) — RajToolBox Network. All rights reserved.</p>
          <p>Estimates only. Verify final system engineering and tariffs locally.</p>
        </div>
      </div>
    </footer>
  );
}
