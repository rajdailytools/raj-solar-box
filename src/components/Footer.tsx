import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { NETWORK_WEBSITES, PARENT_NETWORK } from '../data/network';

export function Footer() {
  return (
    <footer className="mt-14 bg-[#073B5C] dark:bg-[#040E1B] text-[#DCE9F5] border-t border-[#0878D1]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-28 md:pb-12 space-y-10">
        {/* Top Row: Brand, Platform, Founder, Contact & Legal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <Logo size="md" variant="dark" />
            </Link>
            <p className="text-sm text-[#B8D0E6] leading-relaxed">
              International solar energy calculators, renewable planning tools and practical
              educational guides for residential and commercial solar decisions.
            </p>
            <div className="pt-1 text-xs text-[#9CC0DE] space-y-1">
              <p>
                Parent Network:{' '}
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#FFC928] hover:text-[#FEF08A] inline-flex items-center gap-1"
                >
                  RajToolBox.com
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
              <p>
                Founder: <strong className="text-white">Raj Singh Sengar</strong> (B.Sc. Physics)
              </p>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-[#B8D0E6]">
              <li>
                <Link to="/" className="hover:text-[#FFC928] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-[#FFC928] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#FFC928] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-[#FFC928] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFC928] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#FFC928] transition-colors">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Founder &amp; Network
            </h3>
            <ul className="space-y-2 text-sm text-[#B8D0E6]">
              <li>
                <Link to="/about-founder" className="hover:text-[#FFC928] transition-colors">
                  About Founder
                </Link>
              </li>
              <li>
                <Link to="/about-founder" className="hover:text-[#FFC928] transition-colors">
                  Founder Profile
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFC928] transition-colors"
                >
                  RajToolBox Network
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-2">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#9CC0DE] mb-1">
                  Contact
                </span>
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFC928] hover:text-[#FEF08A] break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  rajdailytools@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3.5 tracking-tight">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-[#B8D0E6]">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#FFC928] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#FFC928] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#FFC928] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFC928] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Our Network — All 26 Official Websites */}
        <div className="pt-8 border-t border-white/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-white tracking-tight">
              Our Network (26 Websites)
            </h3>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#38BDF8] hover:text-[#FFC928] inline-flex items-center gap-1"
            >
              Parent Hub: https://www.rajtoolbox.com/
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2 text-xs text-[#B8D0E6]">
            {NETWORK_WEBSITES.map((site) => (
              <li key={site.id} className="truncate">
                {site.isCurrent ? (
                  <span className="font-bold text-[#FFC928]" title="Current website">
                    {site.name} (Current)
                  </span>
                ) : site.url ? (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFC928] transition-colors"
                  >
                    {site.name}
                  </a>
                ) : (
                  <span
                    className="text-[#9CC0DE]/80"
                    title="Official URL pending verification"
                  >
                    {site.name} (Pending)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CC0DE]">
          <p>© 2026 RajSolarBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>Educational estimates only. Verify final system engineering and local regulations.</p>
        </div>
      </div>
    </footer>
  );
}
