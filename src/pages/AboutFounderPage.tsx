import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Code2,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Sun,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PARENT_NETWORK, NETWORK_WEBSITES } from '../data/network';
import { SITE_URL, useSeo } from '../utils/seo';

const FOUNDER_PHOTO_URL = '/assets/aistudio/1798105788942_f4e31304.jpg';

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: 'Website Development',
    description:
      'Building clean, fast, accessible browser-based websites designed for practical everyday use across desktop and mobile devices.',
  },
  {
    icon: Globe,
    title: 'Web Technologies',
    description:
      'Applying modern web standards, client-side calculation engines, responsive layouts, and structured technical SEO.',
  },
  {
    icon: Layers,
    title: 'Digital Platform Development',
    description:
      'Organizing focused utility portals under the RajToolBox Network so visitors can reach specialized tools without clutter.',
  },
  {
    icon: Sun,
    title: 'Technology Innovation',
    description:
      'Exploring ways clear software formulas and interactive guides can make technical planning topics simpler to understand.',
  },
];

export function AboutFounderPage() {
  useSeo({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    description:
      'Meet Raj Singh Sengar, founder of RajToolBox Network, a digital platform network focused on useful online tools, technology and innovation.',
    path: '/about-founder',
    type: 'profile',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Raj Singh Sengar',
        jobTitle: 'Founder of RajToolBox Network',
        email: 'mailto:rajdailytools@gmail.com',
        url: `${SITE_URL}/about-founder`,
        image: `${SITE_URL}${FOUNDER_PHOTO_URL}`,
        alumniOf: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: 'B.Sc. Physics',
        },
        knowsAbout: [
          'Website Development',
          'Web Technologies',
          'Digital Platform Development',
          'Technology Innovation',
        ],
        affiliation: {
          '@type': 'Organization',
          name: PARENT_NETWORK.name,
          url: PARENT_NETWORK.url,
        },
        sameAs: [PARENT_NETWORK.url, `${SITE_URL}/`],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: 'Raj Singh Sengar – Founder of RajToolBox Network',
        url: `${SITE_URL}/about-founder`,
        mainEntity: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: PARENT_NETWORK.name,
        url: PARENT_NETWORK.url,
        founder: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RajSolarBox',
        url: `${SITE_URL}/`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'About Founder',
            item: `${SITE_URL}/about-founder`,
          },
        ],
      },
    ],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'About Founder' },
        ]}
      />

      {/* Founder Profile Hero */}
      <section className="rounded-3xl bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-[#073B5C] via-[#06528A] to-[#0878D1] p-6 sm:p-10 text-white">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-7 md:gap-9">
            {/* Real Founder Photograph (cropped subtly to trim thin scanner border) */}
            <div className="w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden border-4 border-white/85 shadow-2xl shrink-0 bg-[#991B1B]">
              <img
                src={FOUNDER_PHOTO_URL}
                alt="Raj Singh Sengar – Founder of RajToolBox Network"
                className="w-full h-full object-cover object-top scale-[1.07]"
                loading="eager"
              />
            </div>

            <div className="text-center md:text-left space-y-3.5 flex-1">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC928]">
                Founder &amp; Creator
              </p>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Raj Singh Sengar
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[#E0F2FE]">
                Founder of RajToolBox Network
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold text-white">
                  <GraduationCap className="w-4 h-4 text-[#FFC928]" />
                  B.Sc. Physics
                </span>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFC928] text-[#073B5C] text-xs sm:text-sm font-extrabold hover:brightness-105 transition-all"
                >
                  RajToolBox.com
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-sm sm:text-base text-[#DCEEFF] leading-relaxed max-w-2xl pt-1">
                Raj Singh Sengar is the founder of the RajToolBox Network, a growing collection of
                focused online calculator and digital utility platforms built to help users solve
                practical everyday calculations cleanly inside the browser.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Profile Overview */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                Academic Qualification
              </p>
              <p className="font-display text-lg font-extrabold text-[#102A43] dark:text-white mt-1">
                B.Sc. Physics
              </p>
            </div>
            <div className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                Parent Network
              </p>
              <p className="font-display text-lg font-extrabold text-[#102A43] dark:text-white mt-1">
                {NETWORK_WEBSITES.length} Websites
              </p>
            </div>
            <div className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                Official Contact
              </p>
              <a
                href="mailto:rajdailytools@gmail.com"
                className="font-display text-sm sm:text-[15px] font-extrabold text-[#0878D1] dark:text-[#38BDF8] hover:underline mt-1 inline-block break-all"
              >
                rajdailytools@gmail.com
              </a>
            </div>
          </div>

          {/* Truthful About Section */}
          <div className="space-y-4 text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
            <h2 className="font-display text-2xl font-extrabold text-[#102A43] dark:text-white">
              About the Vision Behind RajToolBox Network &amp; RajSolarBox
            </h2>
            <p>
              With an academic background in <strong>B.Sc. Physics</strong> and strong interests in{' '}
              <strong>
                Website Development, Web Technologies, Digital Platform Development, and Technology
                Innovation
              </strong>
              , Raj Singh Sengar founded the RajToolBox Network to create straightforward,
              free-to-access online tools organized by topic.
            </p>
            <p>
              RajSolarBox is the dedicated renewable energy platform in that network. It brings
              together client-side solar calculators, transparent formulas, and educational guides
              so homeowners, students, and planners can explore solar system sizing, battery backup,
              inverter ratings, and cost estimates before speaking with qualified local installers.
            </p>
          </div>

          {/* Areas of Interest */}
          <div className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white">
              Core Interests &amp; Focus Areas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="rounded-2xl bg-[#F8FBFF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-5 space-y-2"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#073B5C] to-[#0878D1] text-white shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#102A43] dark:text-white">
                      {area.title}
                    </h3>
                    <p className="text-sm text-[#526B82] dark:text-[#9CB8D4] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Helpful Navigation CTAs */}
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] text-white text-sm font-bold shadow-md hover:brightness-110 transition-all"
            >
              <Sun className="w-4 h-4 text-[#FFC928]" />
              Explore Solar Calculators
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-white hover:border-[#0878D1] transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#16A765]" />
              Read Solar Guides
            </Link>
            <Link
              to="/#rajtoolbox-network"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-white hover:border-[#7C3AED] transition-colors"
            >
              Explore All {NETWORK_WEBSITES.length} Network Sites
              <ArrowRight className="w-4 h-4 text-[#7C3AED]" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-white hover:border-[#0878D1] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0878D1]" />
              Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
