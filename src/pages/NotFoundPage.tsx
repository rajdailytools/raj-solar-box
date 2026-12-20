import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Sun } from 'lucide-react';
import { getPublishedTools } from '../data/tools';
import { useSeo } from '../utils/seo';

export function NotFoundPage() {
  const toolCount = getPublishedTools().length;

  useSeo({
    title: '404 Page Not Found | RajSolarBox',
    description: 'The solar calculator or tool page you requested could not be found on RajSolarBox.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-8 sm:p-12 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-[#0878D1]/10 dark:bg-[#0878D1]/20 text-[#0878D1] dark:text-[#38BDF8] flex items-center justify-center mx-auto mb-5">
          <Compass className="w-8 h-8" />
        </div>
        <p className="text-xs font-extrabold tracking-widest uppercase text-[#7C3AED] dark:text-[#A78BFA] mb-2">
          ERROR 404
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#102A43] dark:text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#526B82] dark:text-[#9CB8D4] mb-8 leading-relaxed">
          The solar tool or country hub you are looking for may have moved or the URL may be
          mistyped. Use the links below to jump back to our calculators.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] hover:brightness-110 text-white text-sm font-bold transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/tools"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#D5E4F5] dark:border-[#1B3656] text-[#102A43] dark:text-white hover:border-[#0878D1] text-sm font-bold transition-colors"
          >
            <Sun className="w-4 h-4 text-[#FFC928]" />
            Browse All {toolCount} Tools
          </Link>
        </div>
      </div>
    </div>
  );
}
