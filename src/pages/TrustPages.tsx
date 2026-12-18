import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Mail, Shield, Sun } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../utils/seo';

function OwnershipCard() {
  return (
    <div className="rounded-2xl bg-[#F5FAF5] dark:bg-[#0F1F16] border border-[#DCE9DE] dark:border-[#1E3A2A] p-5 space-y-2 text-sm">
      <div className="flex items-center gap-2 font-bold text-[#14532D] dark:text-[#34D399]">
        <Shield className="w-4 h-4 text-[#EAB308]" />
        <span>Platform Ownership &amp; Transparency</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[#647568] dark:text-[#97B09F]">
        <div>
          <span className="block text-xs uppercase tracking-wider">Website</span>
          <strong className="text-[#172B20] dark:text-[#EFF7F1]">RajSolarBox</strong>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-wider">Owner / Founder</span>
          <strong className="text-[#172B20] dark:text-[#EFF7F1]">Raj Singh Sengar</strong>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-wider">Parent Network</span>
          <strong className="text-[#172B20] dark:text-[#EFF7F1]">RajToolBox Network</strong>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  useSeo({
    title: 'About Us – RajSolarBox | RajToolBox Network',
    description:
      'Learn about RajSolarBox, our mission to provide free, transparent solar energy calculators, and founder Raj Singh Sengar of the RajToolBox Network.',
    path: '/about',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mb-2">
            ABOUT RAJSOLARBOX
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight mb-3">
            Power Your Future. Calculate Smarter.
          </h1>
          <p className="text-base text-[#64756E] dark:text-[#97B09F] leading-relaxed">
            RajSolarBox (rajsolarbox.online) is a dedicated international solar energy calculators
            and planning tools portal within the RajToolBox Network, created and founded by Raj Singh
            Sengar.
          </p>
        </div>

        <OwnershipCard />

        <div className="space-y-4 text-[15px] text-[#193326]/85 dark:text-[#DCE8D8] leading-relaxed">
          <h2 className="text-xl font-bold text-[#193326] dark:text-[#EFF7F1]">Our Mission</h2>
          <p>
            Switching to rooftop or off-grid solar involves real technical and financial decisions
            — how many kW to install, how many panels fit your roof, what battery capacity covers
            outages, and whether a quotation makes financial sense. Too often, homeowners are given
            opaque sales projections without seeing the underlying formulas.
          </p>
          <p>
            RajSolarBox.online focuses exclusively on 18 fast, client-side solar calculators across
            10 countries and 9 currencies. Every calculator displays its exact mathematical formula,
            lets you enter your own local electricity tariffs and supplier prices, and clearly
            explains real-world efficiency losses. Detailed solar guides and tutorials are hosted
            separately on our companion guide platform{' '}
            <a
              href="https://rajsolarbox.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#14532D] dark:text-[#34D399] underline underline-offset-4"
            >
              RajSolarBox.info
            </a>
            .
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1] pt-2">
            Built on the RajToolBox Philosophy
          </h2>
          <p>
            Just like RajToolBox, RajSolarBox runs completely in your browser with zero login walls,
            zero hidden fees and zero unnecessary data collection. We believe trustworthy online
            utilities should be clean, fast and transparent.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors"
          >
            <Sun className="w-4 h-4 text-[#EAB308]" />
            Explore All 18 Solar Tools
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1] hover:border-[#059669] transition-colors"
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
  const [submitted, setSubmitted] = useState(false);

  useSeo({
    title: 'Contact Us – RajSolarBox | RajToolBox Network',
    description:
      'Get in touch with RajSolarBox founder Raj Singh Sengar for calculator suggestions, technical corrections or partnership inquiries.',
    path: '/contact',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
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
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#059669] mb-2">
            GET IN TOUCH
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight mb-3">
            Contact RajSolarBox
          </h1>
          <p className="text-base text-[#647568] dark:text-[#97B09F] leading-relaxed">
            Have a question about a solar formula, spotted an error, or want to suggest a new solar
            calculator? Send us a message below or email us directly.
          </p>
        </div>

        <OwnershipCard />

        <div className="flex items-center gap-3 text-sm text-[#172B20] dark:text-[#EFF7F1]">
          <Mail className="w-4 h-4 text-[#059669]" />
          <span>Direct Email:</span>
          <a
            href="mailto:contact@rajsolarbox.online"
            className="font-semibold text-[#14532D] dark:text-[#34D399] underline underline-offset-4"
          >
            contact@rajsolarbox.online
          </a>
        </div>

        {submitted ? (
          <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0F1F16] border border-[#059669]/40 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#14532D] dark:text-[#34D399] font-bold">
              <CheckCircle2 className="w-5 h-5" />
              <span>Message Ready &amp; Recorded</span>
            </div>
            <p className="text-sm text-[#647568] dark:text-[#97B09F]">
              Thank you, {name}. Your note regarding &ldquo;{subject}&rdquo; has been validated. For
              urgent inquiries, you can also reach us directly at{' '}
              <a
                href={`mailto:contact@rajsolarbox.online?subject=${encodeURIComponent(subject)}`}
                className="underline font-semibold text-[#14532D] dark:text-[#34D399]"
              >
                contact@rajsolarbox.online
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-semibold hover:bg-[#059669] cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm text-[#172B20] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm text-[#172B20] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1]">
                Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm text-[#172B20] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
              >
                <option>Tool Feedback</option>
                <option>Suggest a New Solar Calculator</option>
                <option>Report a Formula or Calculation Correction</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#172B20] dark:text-[#EFF7F1]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message or suggestion..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5FAF5]/60 dark:bg-[#0B1710] border border-[#DCE9DE] dark:border-[#1E3A2A] text-sm text-[#172B20] dark:text-[#EFF7F1] focus:outline-none focus:border-[#059669]"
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
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#14532D] to-[#059669] hover:from-[#166534] hover:to-[#047857] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              Send Message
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
      'Read the Privacy Policy for RajSolarBox (rajsolarbox.online), part of the RajToolBox Network founded by Raj Singh Sengar.',
    path: '/privacy-policy',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
          Privacy Policy
        </h1>
        <OwnershipCard />
        <div className="space-y-4 text-[15px] text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed">
          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            1. Client-Side Calculator Processing
          </h2>
          <p>
            All 18 solar energy calculators on RajSolarBox perform calculations locally inside your
            web browser. Your electricity bill amounts, appliance lists, roof measurements and
            custom cost quotes are not transmitted to or stored on our servers.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            2. Local Browser Preferences
          </h2>
          <p>
            RajSolarBox uses your browser&apos;s local storage solely to remember optional user
            preferences such as your chosen Light/Dark display theme and your saved tool bookmarks.
            You may clear these anytime through your browser settings.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            3. Contact Communications
          </h2>
          <p>
            If you email us directly or submit a contact inquiry, we use your contact details only
            to respond to your question or feedback. We never sell or rent user contact information
            to third parties.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            4. Third-Party Links &amp; Updates
          </h2>
          <p>
            Our calculators may link to our companion educational portal RajSolarBox.info or
            external technical references. We are not responsible for the privacy practices of
            external websites. Any updates to this Privacy Policy will be posted directly on this
            page.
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />

      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
          Terms and Conditions
        </h1>
        <OwnershipCard />
        <div className="space-y-4 text-[15px] text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed">
          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using RajSolarBox (https://rajsolarbox.online/), operated by Raj Singh
            Sengar as part of the RajToolBox Network, you agree to be bound by these Terms and
            Conditions.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            2. Informational &amp; Estimation Use Only
          </h2>
          <p>
            All calculators, formulas, tables and estimates on RajSolarBox are provided free of
            charge for preliminary planning use. They do not constitute certified electrical
            engineering design, financial advice or legal/subsidy verification.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            3. Intellectual Property
          </h2>
          <p>
            All original tools, branding, design assets and calculator implementations on
            RajSolarBox belong to RajSolarBox and the RajToolBox Network. You may use calculator
            outputs for personal or business planning, but you may not scrape, clone or republish
            our tools without prior written permission.
          </p>

          <h2 className="text-xl font-bold text-[#172B20] dark:text-[#EFF7F1]">
            4. Limitation of Liability
          </h2>
          <p>
            RajSolarBox and its founder shall not be liable for any direct, indirect or financial
            damages arising from equipment purchases, solar installations or financial decisions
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
      'Important disclaimer explaining that RajSolarBox solar energy calculations and financial projections are estimates only.',
    path: '/disclaimer',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />

      <div className="bg-white dark:bg-[#112218] rounded-2xl border border-[#DCE9DE] dark:border-[#1E3A2A] p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172B20] dark:text-[#EFF7F1] tracking-tight">
          Solar Estimation Disclaimer
        </h1>
        <OwnershipCard />

        <div className="space-y-4 text-[15px] text-[#172B20]/85 dark:text-[#DCE9DE] leading-relaxed">
          <p className="font-semibold text-[#14532D] dark:text-[#34D399]">
            All calculations, energy generation outputs, sizing recommendations and financial return
            projections generated on RajSolarBox are preliminary estimates only.
          </p>
          <p>
            Actual solar energy performance, installation budgets, electricity savings, battery
            runtimes and payback timelines vary significantly based on:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[#647568] dark:text-[#97B09F]">
            <li>Geographic location, seasonal cloud cover, dust, ambient heat and weather patterns.</li>
            <li>Roof pitch, structural integrity, compass orientation and nearby tree or building shading.</li>
            <li>Exact equipment specifications, panel degradation, battery chemistry and installation workmanship.</li>
            <li>Local electricity tariffs, slab structures, fixed utility charges and net-metering regulations.</li>
          </ul>
          <p>
            RajSolarBox does not guarantee any specific energy output, electricity bill reduction,
            financial return on investment or eligibility for government solar subsidies. Always
            obtain a formal on-site engineering assessment from a licensed solar installer and
            verify any subsidy or net-metering policies directly with official government or utility
            portals before making financial commitments.
          </p>
        </div>
      </div>
    </div>
  );
}
