import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Shield } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0F1F16] border-t border-[#DCE9DE] dark:border-[#1E3A2A] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column (Exact RajToolBox Footer Anatomy) */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <Logo size="md" />
            </Link>

            <p className="text-[15px] text-[#647568] dark:text-[#97B09F] font-medium">
              &ldquo;Power Your Future. Calculate Smarter.&rdquo;
            </p>

            <p className="text-sm text-[#647568] dark:text-[#97B09F] leading-relaxed max-w-md">
              Free online solar energy calculators and tools to estimate solar system size, panel
              output, installation costs, battery backup, electricity savings and solar investment
              returns. All calculations run privately in your browser.
            </p>

            <div className="space-y-2.5 pt-2 text-sm">
              <div className="flex items-center gap-2.5 text-[#172B20] dark:text-[#EFF7F1]">
                <Mail className="w-4 h-4 text-[#059669] shrink-0" />
                <a
                  href="mailto:contact@rajsolarbox.online"
                  className="underline decoration-[#DCE9DE] dark:decoration-[#1E3A2A] underline-offset-4 hover:text-[#14532D] dark:hover:text-[#34D399] transition-colors"
                >
                  contact@rajsolarbox.online
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#647568] dark:text-[#97B09F]">
                <Shield className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>Founder: Raj Singh Sengar &middot; RajToolBox Network</span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider uppercase text-[#14532D] dark:text-[#34D399] mb-4">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-[#647568] dark:text-[#97B09F]">
              <li>
                <Link to="/tools?category=Sizing" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Sizing
                </Link>
              </li>
              <li>
                <Link to="/tools?category=Generation" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Generation &amp; Usage
                </Link>
              </li>
              <li>
                <Link to="/tools?category=Cost%20%26%20ROI" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Cost &amp; ROI
                </Link>
              </li>
              <li>
                <Link to="/tools?category=Battery%20%26%20Off-Grid" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Battery &amp; Off-Grid
                </Link>
              </li>
              <li>
                <Link to="/tools?category=Technical" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Technical Specs
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] dark:text-[#34D399] hover:text-[#059669] transition-colors"
                >
                  View All Tools
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-wider uppercase text-[#14532D] dark:text-[#34D399] mb-4">
              Popular Tools
            </h2>
            <ul className="space-y-2.5 text-sm text-[#647568] dark:text-[#97B09F]">
              <li>
                <Link to="/tools/solar-system-size-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar System Size Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/solar-panel-size-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Panel Size Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/solar-savings-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Savings Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/solar-battery-backup-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Battery Backup Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/solar-installation-cost-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Installation Cost Calculator
                </Link>
              </li>
              <li>
                <Link to="/tools/off-grid-solar-system-calculator" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Off-Grid Solar System Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Resources Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider uppercase text-[#14532D] dark:text-[#34D399] mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-[#647568] dark:text-[#97B09F]">
              <li>
                <Link to="/articles" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Solar Guides (30)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#14532D] dark:hover:text-[#EFF7F1] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Estimate Note */}
        <div className="border-t border-[#DCE9DE] dark:border-[#1E3A2A] mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#647568] dark:text-[#97B09F]">
          <p>
            &copy; {new Date().getFullYear()} RajSolarBox (rajsolarbox.online) &middot; Part of{' '}
            <strong className="font-semibold text-[#172B20] dark:text-[#EFF7F1]">
              RajToolBox Network
            </strong>
            . Founded by Raj Singh Sengar.
          </p>
          <p className="max-w-md sm:text-right">
            All solar outputs and financial figures are estimates for planning purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
