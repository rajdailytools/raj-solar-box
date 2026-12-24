import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PARENT_NETWORK } from '../data/network';
import { SITE_URL, useSeo } from '../utils/seo';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';

function OwnershipCard() {
  return (
    <div className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-5 space-y-2 text-sm">
      <div className="flex items-center gap-2 font-bold text-[#073B5C] dark:text-[#38BDF8]">
        <Shield className="w-4 h-4 text-[#FFC928]" />
        <span>Platform Ownership &amp; Transparency</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[#526B82] dark:text-[#9CB8D4]">
        <div>
          <span className="block text-xs uppercase tracking-wider">Website</span>
          <strong className="text-[#102A43] dark:text-[#EFF6FF]">RajSolarBox</strong>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-wider">Founder</span>
          <Link
            to="/about-founder"
            className="font-bold text-[#0878D1] dark:text-[#38BDF8] hover:underline"
          >
            Raj Singh Sengar
          </Link>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-wider">Parent Network</span>
          <a
            href={PARENT_NETWORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0878D1] dark:text-[#38BDF8] hover:underline inline-flex items-center gap-1"
          >
            RajToolBox Network
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  useSeo({
    title: 'About Us – RajSolarBox | RajToolBox Network',
    description:
      'Learn about RajSolarBox, our 26 free solar energy calculators, 20 educational solar guides, and founder Raj Singh Sengar of the RajToolBox Network.',
    path: '/about',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-10 space-y-6 shadow-sm">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0878D1] mb-2">
            ABOUT RAJSOLARBOX
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] tracking-tight mb-3">
            Power Your Future. Calculate Smarter.
          </h1>
          <p className="text-base text-[#526B82] dark:text-[#9CB8D4] leading-relaxed">
            RajSolarBox (www.rajsolarbox.online) is an international solar energy calculators,
            renewable energy tools, and educational planning platform within the{' '}
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0878D1] dark:text-[#38BDF8] underline underline-offset-4"
            >
              RajToolBox Network
            </a>
            , founded by{' '}
            <Link
              to="/about-founder"
              className="font-semibold text-[#0878D1] dark:text-[#38BDF8] underline underline-offset-4"
            >
              Raj Singh Sengar
            </Link>
            .
          </p>
        </div>

        <OwnershipCard />

        <div className="space-y-4 text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            Our Mission
          </h2>
          <p>
            Planning a rooftop, hybrid, or off-grid solar installation requires practical numbers —
            estimated kW system capacity, panel count, battery backup hours, inverter sizing, and
            realistic payback expectations. RajSolarBox brings those calculations into one clean,
            accessible platform so users can explore the math before requesting formal installer
            quotes.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] pt-2">
            What RajSolarBox Offers
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-[#526B82] dark:text-[#9CB8D4]">
            <li>
              <strong className="text-[#102A43] dark:text-white">
                26 Free Client-Side Solar Calculators:
              </strong>{' '}
              Covering 15 categories including system sizing, panels, batteries, inverters, charge
              controllers, installation costs, savings, ROI, efficiency, and off-grid planning.
            </li>
            <li>
              <strong className="text-[#102A43] dark:text-white">
                20 Educational Solar Guides:
              </strong>{' '}
              Plain-language articles inside our{' '}
              <Link
                to="/guides"
                className="font-semibold text-[#0878D1] dark:text-[#38BDF8] underline underline-offset-4"
              >
                Guides library
              </Link>{' '}
              explaining solar PV fundamentals, equipment comparisons, safety, net metering, and
              maintenance.
            </li>
            <li>
              <strong className="text-[#102A43] dark:text-white">
                International Unit &amp; Currency Support:
              </strong>{' '}
              Multiple currency and unit inputs built directly inside individual calculators so
              visitors can enter their own local electricity tariffs and equipment prices.
            </li>
            <li>
              <strong className="text-[#102A43] dark:text-white">
                Transparent Formulas &amp; Browser Privacy:
              </strong>{' '}
              Calculations run directly inside your web browser with no account required, and each
              tool documents its equations, assumptions, and worked example.
            </li>
          </ul>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] pt-2">
            Honest Estimation Standard
          </h2>
          <p>
            Every calculator output and educational guide on RajSolarBox provides preliminary
            estimates only. Actual energy output, installation costs, utility tariffs, savings,
            and regulatory eligibility depend on site-specific conditions, weather, shading,
            equipment specifications, and local laws. Always confirm final system designs with a
            licensed solar installer.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] text-white text-sm font-bold shadow-md hover:brightness-110 transition-all"
          >
            <Sun className="w-4 h-4 text-[#FFC928]" />
            Explore All 26 Solar Tools
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-[#EFF6FF] hover:border-[#0878D1] transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#16A765]" />
            Read 20 Solar Guides
          </Link>
          <Link
            to="/about-founder"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-[#EFF6FF] hover:border-[#7C3AED] transition-colors"
          >
            <User className="w-4 h-4 text-[#7C3AED]" />
            About the Founder
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D5E4F5] dark:border-[#1B3656] text-sm font-bold text-[#102A43] dark:text-[#EFF6FF] hover:border-[#0878D1] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mailtoPrepared, setMailtoPrepared] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useSeo({
    title: 'Contact Us – RajSolarBox | RajToolBox Network',
    description:
      'Contact RajSolarBox and founder Raj Singh Sengar via rajdailytools@gmail.com for solar calculator feedback, corrections or inquiries.',
    path: '/contact',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }
    setError(null);
    const fullSubject = `[RajSolarBox] ${subject}`;
    const fullBody = [
      `Name: ${name.trim()}`,
      `Reply Email: ${email.trim()}`,
      `Topic: ${subject}`,
      '',
      message.trim(),
    ].join('\n');
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(fullBody)}`;
    setMailtoPrepared(href);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-10 space-y-6 shadow-sm">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0878D1] mb-2">
            GET IN TOUCH
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] tracking-tight mb-3">
            Contact RajSolarBox
          </h1>
          <p className="text-base text-[#526B82] dark:text-[#9CB8D4] leading-relaxed">
            Have a question about a solar calculator formula, spotted a correction, or want to
            suggest a new solar guide or tool? Email us directly or prepare your message below.
          </p>
        </div>

        <OwnershipCard />

        {/* Official Email Card */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#0878D1]/30 p-4 sm:p-5">
          <div className="flex items-center gap-3 text-sm text-[#102A43] dark:text-[#EFF6FF]">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#073B5C] to-[#0878D1] text-white shrink-0">
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#526B82] dark:text-[#8FB0CE]">
                Official Contact Email
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-display text-base font-extrabold text-[#0878D1] dark:text-[#38BDF8] hover:underline break-all"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-xs font-bold text-[#102A43] dark:text-white hover:border-[#0878D1] cursor-pointer transition-colors"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#16A765]" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#0878D1]" />
                Copy Email
              </>
            )}
          </button>
        </div>

        {/* Honest Static Form Notice */}
        <div className="rounded-2xl bg-[#F8FBFF] dark:bg-[#0A1A2E] border border-[#D5E4F5] dark:border-[#1B3656] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#526B82] dark:text-[#9CB8D4]">
          <Info className="w-4 h-4 text-[#0878D1] shrink-0 mt-0.5" />
          <p>
            This static website does not include an automated server-side mail backend, so messages
            are <strong className="text-[#102A43] dark:text-white">not</strong> sent directly from
            this page. Submitting the form validates your details and prepares a pre-filled email
            draft that opens in your email app addressed to{' '}
            <strong className="text-[#102A43] dark:text-white">{CONTACT_EMAIL}</strong>.
          </p>
        </div>

        {mailtoPrepared ? (
          <div className="rounded-2xl bg-[#F3F7FF] dark:bg-[#0A1A2E] border border-[#0878D1]/40 p-6 space-y-4">
            <div className="space-y-1.5">
              <p className="font-display text-lg font-extrabold text-[#073B5C] dark:text-[#38BDF8]">
                Your email draft is ready to send
              </p>
              <p className="text-sm text-[#526B82] dark:text-[#9CB8D4]">
                No message has been sent automatically. Click the button below to open your email
                app with your pre-filled message addressed to <strong>{CONTACT_EMAIL}</strong>, or
                copy the email address above and send it manually.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={mailtoPrepared}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] hover:brightness-110 text-white text-sm font-bold shadow-md transition-all"
              >
                <Mail className="w-4 h-4" />
                Open Pre-Filled Email Draft
              </a>
              <button
                type="button"
                onClick={() => setMailtoPrepared(null)}
                className="px-4 py-2.5 rounded-full bg-white dark:bg-[#0D2038] border border-[#D5E4F5] dark:border-[#1B3656] text-xs font-bold text-[#102A43] dark:text-white hover:border-[#0878D1] cursor-pointer"
              >
                Edit Message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[#102A43] dark:text-[#EFF6FF]"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F7FF]/60 dark:bg-[#071426] border border-[#D5E4F5] dark:border-[#1B3656] text-sm text-[#102A43] dark:text-[#EFF6FF] focus:outline-none focus:border-[#0878D1]"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-[#102A43] dark:text-[#EFF6FF]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F7FF]/60 dark:bg-[#071426] border border-[#D5E4F5] dark:border-[#1B3656] text-sm text-[#102A43] dark:text-[#EFF6FF] focus:outline-none focus:border-[#0878D1]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-sm font-semibold text-[#102A43] dark:text-[#EFF6FF]"
              >
                Subject
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F7FF]/60 dark:bg-[#071426] border border-[#D5E4F5] dark:border-[#1B3656] text-sm text-[#102A43] dark:text-[#EFF6FF] focus:outline-none focus:border-[#0878D1]"
              >
                <option>Tool Feedback</option>
                <option>Suggest a New Solar Calculator</option>
                <option>Report a Formula or Calculation Correction</option>
                <option>Solar Guide Suggestion</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-[#102A43] dark:text-[#EFF6FF]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message, feedback, or question..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F7FF]/60 dark:bg-[#071426] border border-[#D5E4F5] dark:border-[#1B3656] text-sm text-[#102A43] dark:text-[#EFF6FF] focus:outline-none focus:border-[#0878D1]"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#073B5C] to-[#0878D1] hover:brightness-110 text-white text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Prepare Email Draft
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy – RajSolarBox',
    description:
      'Read the Privacy Policy for RajSolarBox (www.rajsolarbox.online), part of the RajToolBox Network founded by Raj Singh Sengar.',
    path: '/privacy-policy',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-10 space-y-6 shadow-sm">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] tracking-tight">
          Privacy Policy
        </h1>
        <OwnershipCard />
        <div className="space-y-4 text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            1. Client-Side Calculator Processing
          </h2>
          <p>
            All 26 solar energy calculators on RajSolarBox ({SITE_URL}) perform calculations locally
            inside your web browser. Your electricity bill amounts, appliance lists, roof
            measurements, and custom cost quotes are not transmitted to or stored on our servers.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            2. Local Browser Preferences
          </h2>
          <p>
            RajSolarBox uses your browser&apos;s local storage solely to remember optional user
            preferences such as your chosen Light/Dark display theme and your saved tool bookmarks.
            You may clear these anytime through your browser settings.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            3. Contact Communications
          </h2>
          <p>
            If you email us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#0878D1] dark:text-[#38BDF8] underline"
            >
              {CONTACT_EMAIL}
            </a>
            , we use your contact details only to respond to your question or feedback. We never
            sell or rent user contact information to third parties.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            4. Third-Party Advertising &amp; External Links
          </h2>
          <p>
            RajSolarBox displays third-party advertisements and links to other websites within the{' '}
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0878D1] dark:text-[#38BDF8] underline"
            >
              RajToolBox Network
            </a>{' '}
            and external references. Third-party ad providers and external websites operate under
            their own privacy policies and cookie practices. Any updates to this Privacy Policy will
            be posted directly on this page.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  useSeo({
    title: 'Terms and Conditions – RajSolarBox',
    description:
      'Review the Terms and Conditions for using solar energy calculators and educational guides on RajSolarBox.',
    path: '/terms-and-conditions',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />

      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-10 space-y-6 shadow-sm">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] tracking-tight">
          Terms and Conditions
        </h1>
        <OwnershipCard />
        <div className="space-y-4 text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using RajSolarBox ({SITE_URL}/), founded by Raj Singh Sengar as part of
            the RajToolBox Network, you agree to be bound by these Terms and Conditions.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            2. Informational &amp; Estimation Use Only
          </h2>
          <p>
            All 26 solar calculators, formulas, tables, estimates, and 20 educational guides on
            RajSolarBox are provided free of charge for preliminary planning and learning use. They
            do not constitute certified electrical engineering design, financial advice, or
            legal/subsidy verification.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            3. Intellectual Property
          </h2>
          <p>
            All original tools, branding, design assets, guides, and calculator implementations on
            RajSolarBox belong to RajSolarBox and the RajToolBox Network. You may use calculator
            outputs for personal or business planning, but you may not scrape, clone, or republish
            our tools without prior written permission.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#102A43] dark:text-[#EFF6FF]">
            4. Limitation of Liability
          </h2>
          <p>
            RajSolarBox and its founder shall not be liable for any direct, indirect, or financial
            damages arising from equipment purchases, solar installations, or financial decisions
            made in reliance on preliminary website estimates.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  useSeo({
    title: 'Disclaimer – Solar Calculation Estimates | RajSolarBox',
    description:
      'Important disclaimer explaining that RajSolarBox solar energy calculations and educational guides are estimates for planning only.',
    path: '/disclaimer',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />

      <div className="bg-white dark:bg-[#0D2038] rounded-3xl border border-[#D5E4F5] dark:border-[#1B3656] p-6 sm:p-10 space-y-6 shadow-sm">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A43] dark:text-[#EFF6FF] tracking-tight">
          Solar Estimation Disclaimer
        </h1>
        <OwnershipCard />

        <div className="space-y-4 text-[15px] text-[#334E68] dark:text-[#CBDCEE] leading-relaxed">
          <p className="font-semibold text-[#073B5C] dark:text-[#38BDF8]">
            All calculations, energy generation outputs, sizing recommendations, financial return
            projections, and educational guides on RajSolarBox are preliminary estimates for
            informational purposes only.
          </p>
          <p>
            Actual solar energy performance, installation budgets, electricity savings, battery
            runtimes, and payback timelines vary significantly based on:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[#526B82] dark:text-[#9CB8D4]">
            <li>Geographic location, seasonal cloud cover, dust, ambient heat, and weather patterns.</li>
            <li>Roof pitch, structural integrity, compass orientation, and nearby tree or building shading.</li>
            <li>Exact equipment specifications, panel degradation, battery chemistry, and installation workmanship.</li>
            <li>Local electricity tariffs, slab structures, fixed utility charges, and net-metering regulations.</li>
          </ul>
          <p>
            RajSolarBox does not guarantee any specific energy output, electricity bill reduction,
            financial return on investment, or eligibility for government solar subsidies. Always
            obtain a formal on-site engineering assessment from a licensed solar installer and
            verify any subsidy or net-metering policies directly with official government or utility
            portals before making financial commitments.
          </p>
        </div>
      </div>
    </div>
  );
}
