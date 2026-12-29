import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ClipboardList,
  FileBarChart,
  Layers3,
  LockKeyhole,
  Menu,
  Smartphone,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (path: string) => `${basePath}${path}`;
const androidDownloadUrl = "https://pro-corporate.en.uptodown.com/android";
const whatsappUrl = "https://wa.me/265882549277";

const capabilities = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Applications, in one place",
    body: "Create, review and inspect applications as borrowers move through approval workflows.",
  },
  {
    icon: UsersRound,
    number: "02",
    title: "A connected customer record",
    body: "Keep borrower profiles, credit history and account records together for your team.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Loans through to collection",
    body: "Track loan terms, repayment schedules, extensions, restructures and account status.",
  },
  {
    icon: FileBarChart,
    number: "04",
    title: "Portfolio visibility",
    body: "Use portfolio, collection, branch and loan-officer reports to spot trends and risk.",
  },
];

const modules = [
  {
    title: "Applications",
    description:
      "Create, review and inspect borrower applications, then move them through your approval workflow.",
  },
  {
    title: "Customers",
    description:
      "Keep borrower profiles, credit history and individual account records together for your team.",
  },
  {
    title: "Loans & repayments",
    description:
      "Track loan terms and schedules, record repayments, and manage extensions or restructures.",
  },
  {
    title: "Collections",
    description:
      "Follow overdue accounts through collection cases, with case tracking and configurable penalties.",
  },
  {
    title: "Accounting & operations",
    description:
      "Coordinate ledger activity, branches, staff assignments and day-to-day operations.",
  },
  {
    title: "Reports & audit logs",
    description:
      "Review portfolio, collection and revenue trends while keeping an accountable activity history.",
  },
];

const trustedOrganizations = [
  { name: "Ohio Microfinance", logo: "/images/ohio-microfinance.png" },
  { name: "Renmal Capital", wordmark: "Renmal" },
  { name: "Nyenyezi Microfinance", logo: "/images/nyenyezi-microfinance.png" },
];

export default function Home() {
  return (
    <main className="pc-site" id="top">
      <header className="pc-nav">
        <a className="pc-brand" href="#top" aria-label="ProCorporate home">
          <span className="pc-brand-mark"><span /></span>
          <span>pro<span className="pc-brand-light">corporate</span></span>
        </a>
        <nav aria-label="Main navigation">
          <Link href="/platform/">Platform</Link>
          <a href="#capabilities">Capabilities</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>
        <a className="pc-nav-cta" href="#contact">Book a conversation <ArrowRight size={16} /></a>
        <Link className="pc-mobile-menu" href="/platform/" aria-label="Learn more about the platform"><Menu /></Link>
      </header>

      <section className="pc-hero">
        <div className="pc-hero-copy">
          <p className="pc-eyebrow"><span /> DIGITAL OPERATIONS FOR MICROFINANCE</p>
          <h1>Run your lending operations with <em>clarity.</em></h1>
          <p className="pc-hero-lead">A connected lending and operations platform for MFIs, SACCOs, credit cooperatives and lending businesses.</p>
          <div className="pc-hero-actions">
            <Link className="pc-button" href="/platform/">Learn more <ArrowRight size={18} /></Link>
            <a className="pc-button pc-button-download" href={androidDownloadUrl} target="_blank" rel="noopener noreferrer">Download now <Smartphone size={17} /></a>
            <a className="pc-quiet-link" href="#platform">Explore the platform <ArrowDownRight size={17} /></a>
          </div>
          <div className="pc-proof"><span className="pc-proof-icon"><Check size={16} /></span><span>Built around the day-to-day work of lending teams</span></div>
        </div>
        <div className="pc-hero-visual" id="platform">
          <div className="pc-visual-top"><span className="pc-live-dot" /> PRO CORPORATE <span>OPERATIONS OVERVIEW</span></div>
          <img src={asset("/images/landing-team.webp")} alt="A lending team working with customers" />
          <a className="pc-uptodown-banner" href={androidDownloadUrl} title="Download Pro Corporate" target="_blank" rel="noopener noreferrer"><img src="https://stc.utdstc.com/img/mediakit/certified-free.png" alt="Download Pro Corporate" /></a>
        </div>
      </section>

      <div className="pc-trustbar"><span>FOR MICROFINANCE INSTITUTIONS</span><i /> <span>APPLICATION-TO-COLLECTION WORKFLOWS</span><i /> <span>WEBSITE INTEGRATION</span><i /> <span>GROWS WITH YOUR OPERATIONS</span></div>

      <section className="pc-intro" id="about">
        <div className="pc-intro-label"><span>01 / THE PLATFORM</span><div /></div>
        <div><p className="pc-eyebrow">LESS FRAGMENTED. MORE VISIBLE.</p><h2>From first application to final repayment, <em>everything connects.</em></h2><p className="pc-body">Designed for deposit-taking and non-deposit-taking MFIs, SACCOs, credit cooperatives and lending businesses, ProCorporate connects loan workflows, accounting, collections and team operations—from a single branch to a multi-organization network.</p></div>
      </section>

      <section className="pc-capabilities" id="capabilities">
        <div className="pc-section-head"><div><p className="pc-eyebrow">A BETTER VIEW OF THE WORK</p><h2>Made for the people<br />who keep lending moving.</h2></div><p>Useful structure for frontline staff and a clearer view for management, across the workflows your institution relies on.</p></div>
        <div className="pc-cap-grid">{capabilities.map(({ icon: Icon, number, title, body }) => <article className="pc-cap-card" key={number}><div className="pc-cap-top"><span className="pc-cap-icon"><Icon size={21} /></span><span>{number}</span></div><h3>{title}</h3><p>{body}</p><span className="pc-card-line" /></article>)}</div>
      </section>

      <section className="pc-showcase">
        <div className="pc-showcase-copy"><p className="pc-eyebrow pc-eyebrow-light"><span /> DESIGNED FOR DAILY OPERATIONS</p><h2>Know what’s happening across your portfolio.</h2><p>Bring the information your team needs into a practical operating view, from an application waiting for review to repayments that need follow-up.</p><ul><li><Check /> See application and loan activity together</li><li><Check /> Monitor repayment progress and collections</li><li><Check /> Give managers clear reporting to work from</li></ul><a className="pc-button pc-button-gold" href="#contact">Talk through your workflow <ArrowRight size={18} /></a></div>
        <div className="pc-showcase-image"><img src={asset("/images/consultation.webp")} alt="A representative consulting with a customer" /><div className="pc-image-caption"><span>SUPPORTING DAILY OPERATIONS</span><ArrowRight size={18} /></div></div>
      </section>

      <section className="pc-workflow" id="how-it-works">
        <div className="pc-section-head"><div><p className="pc-eyebrow">CONNECTED FROM THE START</p><h2>A smoother path through<br />the lending lifecycle.</h2></div><p>Connect customer-facing application channels to the internal process your staff use to review, manage and report.</p></div>
        <div className="pc-steps"><article><span>01</span><div><h3>Capture</h3><p>Receive applications from your website or record them with staff-assisted entry.</p></div><ArrowRight /></article><article><span>02</span><div><h3>Review & manage</h3><p>Move requests through review and approval while keeping customer and loan details together.</p></div><ArrowRight /></article><article><span>03</span><div><h3>Track & learn</h3><p>Record repayments, follow collections and use reports to understand portfolio performance.</p></div><ArrowRight /></article></div>
      </section>

      <section className="pc-modules">
        <div className="pc-modules-heading">
          <div>
            <p className="pc-eyebrow">A PRACTICAL TOOLKIT</p>
            <h2>One platform.<br /><em>Connected modules.</em></h2>
          </div>
          <p>Choose a module to learn more about the workflows your team can manage.</p>
        </div>
        <div className="pc-module-list">
          {modules.map(({ title, description }, i) => (
            <details className="pc-module-item" key={title}>
              <summary className="pc-module-trigger">
                <span>0{i + 1}</span>
                <strong>{title}</strong>
                <ArrowRight className="pc-module-chevron" size={17} aria-hidden="true" />
              </summary>
              <p className="pc-module-description">{description}</p>
            </details>
          ))}
        </div>
        <div className="pc-module-note"><LockKeyhole size={18} /><span>Roles, permissions and audit logs help support accountable operations.</span></div>
      </section>

      <section className="pc-proof-section">
        <div className="pc-proof-image">
          <img
            src={asset("/images/loan-request.webp")}
            alt="A customer discussing a lending request with a representative"
          />
        </div>
        <div className="pc-proof-copy">
          <p className="pc-eyebrow">IN USE WITH LENDING TEAMS</p>
          <h2>Built for real lending operations.</h2>
          <p>
            ProCorporate gives microfinance teams one place to manage applications,
            customers, loans, repayments and portfolio reporting.
          </p>
          <p className="pc-footnote">
            Each deployment can be configured around an institution’s branding,
            processes and website connection.
          </p>
          <div className="pc-app-download-card">
            <a
              className="pc-app-icon-link"
              href={androidDownloadUrl}
              title="Download Pro Corporate on Uptodown"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={100}
                height={100}
                loading="lazy"
                decoding="async"
                alt="Pro Corporate app icon"
                src="https://img.utdstc.com/icon/a25/559/a25559182e58c0861072178a0e6c7751823d846253f26abe70c704709239ce40"
                srcSet="https://img.utdstc.com/icon/a25/559/a25559182e58c0861072178a0e6c7751823d846253f26abe70c704709239ce40:100 1x, https://img.utdstc.com/icon/a25/559/a25559182e58c0861072178a0e6c7751823d846253f26abe70c704709239ce40:200 2x, https://img.utdstc.com/icon/a25/559/a25559182e58c0861072178a0e6c7751823d846253f26abe70c704709239ce40:300 3x"
              />
            </a>
            <div className="pc-app-download-copy">
              <a
                href={androidDownloadUrl}
                title="Download Pro Corporate"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pro Corporate
              </a>
              <p>Microfinance &amp; loan app for MFIs: loans, repayments, accounting &amp; AI.</p>
              <span>Click the icon to download on Uptodown.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pc-trusted-section" aria-label="Organizations that trust ProCorporate">
        <div className="pc-trusted-heading">
          <p className="pc-eyebrow">TRUSTED BY</p>
          <h2>Microfinance teams moving forward.</h2>
        </div>
        <div className="pc-trusted-marquee">
          <div className="pc-trusted-track">
            {[false, true].map((duplicate) => (
              <div
                className="pc-trusted-group"
                aria-hidden={duplicate}
                key={duplicate ? "duplicate" : "primary"}
              >
                {trustedOrganizations.map(({ name, logo, wordmark }) => (
                  <div className="pc-trusted-card" key={name}>
                    {logo ? (
                      <img src={asset(logo)} alt="" loading="eager" />
                    ) : (
                      <span className="pc-trusted-wordmark" aria-hidden="true">{wordmark}</span>
                    )}
                    <span className="pc-trusted-name">{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pc-cta" id="contact"><div className="pc-cta-orbit pc-orbit-one"/><div className="pc-cta-orbit pc-orbit-two"/><div className="pc-cta-content"><p className="pc-eyebrow pc-eyebrow-light"><span /> YOUR OPERATIONS, CONNECTED</p><h2>Let’s shape a better<br />way to manage lending.</h2><p>See how ProCorporate could fit your institution’s workflows, reporting needs and customer application channels.</p><a className="pc-button pc-button-gold" href={whatsappUrl} title="Book a conversation on WhatsApp" target="_blank" rel="noopener noreferrer">Book a conversation on WhatsApp <ArrowRight size={18} /></a></div><div className="pc-cta-contact"><span>START A CONVERSATION</span><a href="mailto:ngowelak@gmail.com">ngowelak@gmail.com</a><a href={whatsappUrl} aria-label="Chat with ProCorporate on WhatsApp at 0882549277" target="_blank" rel="noopener noreferrer">WhatsApp: 0882549277</a><a href="tel:+265981954171">+265 981 954 171</a></div></section>

      <footer className="pc-footer"><a className="pc-brand pc-footer-brand" href="#top"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></a><p>Digital operations for microfinance institutions.</p><div className="pc-footer-links"><Link href="/platform/">Platform</Link><a href="#capabilities">Capabilities</a><a href="#how-it-works">How it works</a><a href="#contact">Contact</a></div><span className="pc-copyright">© {new Date().getFullYear()} ProCorporate · Developed by Nyenyezi Technologies</span><div className="pc-legal-links"><Link href="/privacy/">Privacy Policy</Link><Link href="/terms/">Terms of Use</Link></div></footer>
    </main>
  );
}
