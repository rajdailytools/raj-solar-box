import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Sun } from 'lucide-react';
import { useSeo } from '../utils/seo';

export function NotFoundPage() {
  useSeo({
    title: '404 Page Not Found | RajSolarBox',
    description: 'The solar calculator or tool page you requested could not be found on RajSolarBox.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE8D8] dark:border-[#1E3A2A] p-8 sm:p-12 shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-[#14532D]/10 dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] flex items-center justify-center mx-auto mb-5">
          <Compass className="w-8 h-8" />
        </div>
        <p className="text-xs font-bold tracking-widest uppercase text-[#059669] mb-2">
          ERROR 404
        </p>
        <h1 className="text-3xl font-extrabold text-[#193326] dark:text-[#EFF7F1] mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#64756E] dark:text-[#97B09F] mb-8 leading-relaxed">
          The solar tool or country hub you are looking for may have moved or the URL may be
          mistyped. Use the links below to jump back to our calculators.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/tools"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#DCE9DE] dark:border-[#1E3A2A] text-[#172B20] dark:text-[#EFF7F1] hover:border-[#059669] text-sm font-semibold transition-colors"
          >
            <Sun className="w-4 h-4 text-[#EAB308]" />
            Browse All 18 Tools
          </Link>
        </div>
      </div>
    </div>
  );
}
