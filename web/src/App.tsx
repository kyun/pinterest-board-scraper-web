import { useMemo } from "react";

const highlights = [
  {
    title: "Transparent data usage",
    description:
      "We only request the minimum permissions required to deliver bookmarking and discovery features in your browser."
  },
  {
    title: "Clear user controls",
    description:
      "Export, delete, or refresh your saved boards at any time from the in-extension dashboard."
  },
  {
    title: "Responsive support",
    description:
      "Contact our team directly from the extension or this site and receive a reply within two business days."
  }
];

const termsPoints = [
  {
    title: "Acceptance of terms",
    content:
      "By installing or using the extension you agree to our Terms of Service, Privacy Policy, and any future updates."
  },
  {
    title: "Permitted use",
    content:
      "Use the extension only for personal or professional workflows that comply with Chrome Web Store policies and local laws."
  },
  {
    title: "Updates",
    content:
      "We may push automatic updates through the Chrome Web Store to deliver new features, security patches, or bug fixes."
  },
  {
    title: "Termination",
    content:
      "Misuse, reverse engineering, or attempts to circumvent security may result in immediate suspension of service."
  }
];

const privacyPoints = [
  {
    title: "Data collection",
    content:
      "We store board metadata, optional notes, and diagnostic logs. We never collect passwords, payment information, or browsing history."
  },
  {
    title: "Third-party services",
    content:
      "Analytics is anonymized and hosted on privacy-first platforms. We never sell your data or share personally identifiable information."
  },
  {
    title: "User control",
    content:
      "You can request a complete export or deletion of your data by emailing our support address at any time."
  },
  {
    title: "Data retention",
    content:
      "User-generated content is kept for as long as you maintain an active account or until you request removal."
  }
];

const faqs = [
  {
    question: "How do I publish to the Chrome Web Store?",
    answer:
      "Follow Google's developer program policies, upload your package, and link to this policy site when you submit your listing."
  },
  {
    question: "Can I customize branding?",
    answer:
      "Yes. Replace the logo, update the palette in tailwind.config.ts, and redeploy to GitHub Pages with the provided script."
  },
  {
    question: "Is GitHub Pages deployment included?",
    answer:
      "Run npm run deploy to build the site and push the production bundle to the gh-pages branch."
  }
];

function SectionHeader({ id, eyebrow, title, description }: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div id={id} className="text-center">
      <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-300">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-bold text-slate-100 md:text-4xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{description}</p>
    </div>
  );
}

export default function App() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#hero"
            className="text-lg font-semibold tracking-tight text-slate-100 transition hover:text-primary-300"
          >
            Extension Policies
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a className="transition hover:text-primary-200" href="#terms">
              Terms
            </a>
            <a className="transition hover:text-primary-200" href="#privacy">
              Privacy
            </a>
            <a className="transition hover:text-primary-200" href="#contact">
              Support
            </a>
            <a className="rounded-full border border-primary-400 px-4 py-2 text-primary-200 transition hover:border-primary-300 hover:text-primary-100" href="https://chromewebstore.google.com/" target="_blank" rel="noreferrer">
              Chrome Web Store
            </a>
          </div>
          <button className="md:hidden" aria-label="Open navigation menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-7 w-7 text-slate-100"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </nav>
      </header>

      <main>
        <section id="hero" className="border-b border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-primary-900/30">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 md:flex-row md:items-center">
            <div className="md:w-1/2">
              <span className="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-200 ring-1 ring-inset ring-primary-400/40">
                Chrome extension launch kit
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 md:text-5xl">
                Publish with confidence using compliant terms & policies
              </h1>
              <p className="mt-6 text-lg text-slate-300">
                This landing page provides everything you need to satisfy Chrome Web Store requirements: Terms of Service, Privacy Policy, contact information, and support pledge. Customize it for your product and deploy to GitHub Pages in minutes.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#terms"
                  className="rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-slate-900 shadow-lg shadow-primary-500/30 transition hover:bg-primary-400"
                >
                  Review Terms
                </a>
                <a
                  href="#contact"
                  className="rounded-lg border border-slate-700 px-6 py-3 text-base font-semibold text-slate-200 transition hover:border-primary-400 hover:text-primary-200"
                >
                  Contact us
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-[0_30px_80px_-40px_rgba(59,130,246,0.65)]">
                <h2 className="text-xl font-semibold text-slate-100">Why maintain a policy site?</h2>
                <ul className="mt-6 space-y-4 text-sm text-slate-300">
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-primary-200">
                      1
                    </span>
                    Demonstrate transparency and comply with Chrome Web Store requirements for public listings.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-primary-200">
                      2
                    </span>
                    Provide users with easy access to data practices, support channels, and service terms.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-primary-200">
                      3
                    </span>
                    Reduce support friction with a single source of truth for consent language and release notes.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-950/40 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-[0_20px_60px_-40px_rgba(59,130,246,0.65)]"
              >
                <h3 className="text-xl font-semibold text-slate-100">{highlight.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{highlight.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
            <SectionHeader
              id="terms"
              eyebrow="Terms of service"
              title="Your obligations when using the extension"
              description="Read through the key points below and tailor them to reflect how your product handles access, payments, and acceptable use."
            />
            <div className="grid gap-8 md:grid-cols-2">
              {termsPoints.map((point) => (
                <article key={point.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
                  <h3 className="text-lg font-semibold text-slate-100">{point.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{point.content}</p>
                </article>
              ))}
            </div>
            <div className="rounded-3xl border border-slate-800 bg-primary-500/10 p-8 text-primary-100">
              <h3 className="text-xl font-semibold">Need a full legal document?</h3>
              <p className="mt-3 text-sm leading-6">
                Link a PDF or hosted document with the complete terms. You can also embed a Notion or Google Docs page for longer policies and keep this summary for quick reference.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-950/40 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
            <SectionHeader
              id="privacy"
              eyebrow="Privacy policy"
              title="How we protect extension user data"
              description="Inform users about the scope of data collection, processing, and retention. Update the statements below to match your actual implementation."
            />
            <div className="grid gap-8 md:grid-cols-2">
              {privacyPoints.map((point) => (
                <article key={point.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
                  <h3 className="text-lg font-semibold text-slate-100">{point.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{point.content}</p>
                </article>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-primary-500/40 bg-primary-500/10 p-6">
                <h3 className="text-lg font-semibold text-primary-100">Data requests</h3>
                <p className="mt-3 text-sm leading-6 text-primary-50/90">
                  Email privacy@yourextension.com with the subject line "Data request" to export or delete your stored information. Requests are processed within 10 days.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <h3 className="text-lg font-semibold text-slate-100">Compliance</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  We follow GDPR, CCPA, and other applicable privacy regulations. If you operate in additional regions, document the relevant compliance statements here.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
            <SectionHeader
              id="faqs"
              eyebrow="Frequently asked questions"
              title="Helpful context for reviewers and users"
              description="Customize the answers so Chrome Web Store reviewers can quickly understand your onboarding, permissions, and support flows."
            />
            <dl className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-5"
                >
                  <dt className="text-base font-semibold text-slate-100">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-300">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-slate-950/40 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[2fr_3fr]">
            <div>
              <SectionHeader
                id="contact"
                eyebrow="Support & contact"
                title="We are here to help"
                description="Users must have a direct line to request assistance or raise privacy concerns. Fill in the channels that your team actively monitors."
              />
              <div className="mt-10 space-y-6 text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-slate-100">Support email:</span> support@yourextension.com
                </p>
                <p>
                  <span className="font-semibold text-slate-100">Privacy email:</span> privacy@yourextension.com
                </p>
                <p>
                  <span className="font-semibold text-slate-100">Business hours:</span> Monday – Friday, 9:00–18:00 KST
                </p>
                <p>
                  <span className="font-semibold text-slate-100">Response time:</span> Within 48 hours for all inquiries
                </p>
              </div>
            </div>
            <div className="h-full rounded-3xl border border-primary-500/30 bg-primary-500/10 p-10 text-primary-100">
              <h3 className="text-2xl font-semibold">Release process</h3>
              <ol className="mt-6 list-decimal space-y-4 pl-4 text-sm leading-6">
                <li>
                  Update policy content to match the latest extension release and version number.
                </li>
                <li>
                  Commit your changes and run <code className="rounded bg-slate-900/70 px-1 py-0.5">npm run build</code> locally to confirm the site compiles.
                </li>
                <li>
                  Deploy with <code className="rounded bg-slate-900/70 px-1 py-0.5">npm run deploy</code> to publish the static build to GitHub Pages.
                </li>
                <li>
                  Add the GitHub Pages URL to the Chrome Web Store listing under the Privacy Practices section.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p className="text-center md:text-left">
            © {currentYear} Your Extension, Inc. All rights reserved.
          </p>
          <div className="flex justify-center gap-6">
            <a className="transition hover:text-primary-200" href="#terms">
              Terms
            </a>
            <a className="transition hover:text-primary-200" href="#privacy">
              Privacy
            </a>
            <a className="transition hover:text-primary-200" href="#contact">
              Contact
            </a>
            <a className="transition hover:text-primary-200" href="#faqs">
              FAQs
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
