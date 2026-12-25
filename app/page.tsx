import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Building2,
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

const capabilities = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Applications, in one place",
    body: "Bring online and staff-assisted applications into a clear review queue. Keep applicant details, guarantors and collateral connected to each request.",
  },
  {
    icon: UsersRound,
    number: "02",
    title: "A connected customer record",
    body: "Give your team a useful view of customer profiles, loan history and activity, without hunting across paper files and spreadsheets.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Loans through to collection",
    body: "Follow approved loans, due amounts and repayment activity from one operational workspace, with clearer follow-up for your team.",
  },
  {
    icon: FileBarChart,
    number: "04",
    title: "Portfolio visibility",
    body: "Review collection rates, portfolio health and revenue trends through management dashboards and exportable reports.",
  },
];

const modules = [
  "Applications",
  "Customers",
  "Loans & repayments",
  "Collections",
  "Accounting & operations",
  "Reports & audit logs",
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
          <a href="#platform">Platform</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>
        <a className="pc-nav-cta" href="#contact">Book a conversation <ArrowRight size={16} /></a>
        <a className="pc-mobile-menu" href="#platform" aria-label="Explore the platform"><Menu /></a>
      </header>

      <section className="pc-hero">
        <div className="pc-hero-copy">
          <p className="pc-eyebrow"><span /> DIGITAL OPERATIONS FOR MICROFINANCE</p>
          <h1>Run your lending operations with <em>clarity.</em></h1>
          <p className="pc-hero-lead">ProCorporate brings applications, customers, loans, repayments and reporting into one connected workspace for your team.</p>
          <div className="pc-hero-actions">
            <a className="pc-button" href="#contact">See what ProCorporate can do <ArrowRight size={18} /></a>
            <a className="pc-quiet-link" href="#platform">Explore the platform <ArrowDownRight size={17} /></a>
          </div>
          <div className="pc-proof"><span className="pc-proof-icon"><Check size={16} /></span><span>Built around the day-to-day work of lending teams</span></div>
        </div>
        <div className="pc-hero-visual" id="platform">
          <div className="pc-visual-top"><span className="pc-live-dot" /> PRO CORPORATE <span>OPERATIONS OVERVIEW</span></div>
          <img src={asset("/images/product-dashboard.png")} alt="ProCorporate operations dashboard with portfolio metrics and repayment calendar" />
          <div className="pc-float-card"><span className="pc-float-icon"><BarChart3 size={20} /></span><span><small>ONE CONNECTED WORKSPACE</small><strong>See the full picture</strong></span><span className="pc-float-arrow"><ArrowRight size={18} /></span></div>
        </div>
      </section>

      <div className="pc-trustbar"><span>FOR MICROFINANCE INSTITUTIONS</span><i /> <span>APPLICATION-TO-COLLECTION WORKFLOWS</span><i /> <span>WEBSITE INTEGRATION</span><i /> <span>GROWS WITH YOUR OPERATIONS</span></div>

      <section className="pc-intro" id="about">
        <div className="pc-intro-label"><span>01 / THE PLATFORM</span><div /></div>
        <div><p className="pc-eyebrow">LESS FRAGMENTED. MORE VISIBLE.</p><h2>From first application to final repayment, <em>everything connects.</em></h2><p className="pc-body">Paper forms, separate spreadsheets and disconnected follow-ups make it harder to see what needs attention. ProCorporate gives your staff a shared operational system for managing the lending lifecycle and understanding performance.</p></div>
      </section>

      <section className="pc-capabilities" id="capabilities">
        <div className="pc-section-head"><div><p className="pc-eyebrow">A BETTER VIEW OF THE WORK</p><h2>Made for the people<br />who keep lending moving.</h2></div><p>Useful structure for frontline staff and a clearer view for management, across the workflows your institution relies on.</p></div>
        <div className="pc-cap-grid">{capabilities.map(({ icon: Icon, number, title, body }) => <article className="pc-cap-card" key={number}><div className="pc-cap-top"><span className="pc-cap-icon"><Icon size={21} /></span><span>{number}</span></div><h3>{title}</h3><p>{body}</p><span className="pc-card-line" /></article>)}</div>
      </section>

      <section className="pc-showcase">
        <div className="pc-showcase-copy"><p className="pc-eyebrow pc-eyebrow-light"><span /> DESIGNED FOR DAILY OPERATIONS</p><h2>Know what’s happening across your portfolio.</h2><p>Bring the information your team needs into a practical operating view, from an application waiting for review to repayments that need follow-up.</p><ul><li><Check /> See application and loan activity together</li><li><Check /> Monitor repayment progress and collections</li><li><Check /> Give managers clear reporting to work from</li></ul><a className="pc-button pc-button-gold" href="#contact">Talk through your workflow <ArrowRight size={18} /></a></div>
        <div className="pc-showcase-image"><img src={asset("/images/product-repayments.png")} alt="ProCorporate repayments workspace with balances and monthly projections" /><div className="pc-image-caption"><span>REPAYMENTS & COLLECTIONS</span><ArrowRight size={18} /></div></div>
      </section>

      <section className="pc-workflow" id="how-it-works">
        <div className="pc-section-head"><div><p className="pc-eyebrow">CONNECTED FROM THE START</p><h2>A smoother path through<br />the lending lifecycle.</h2></div><p>Connect customer-facing application channels to the internal process your staff use to review, manage and report.</p></div>
        <div className="pc-steps"><article><span>01</span><div><h3>Capture</h3><p>Receive applications from your website or record them with staff-assisted entry.</p></div><ArrowRight /></article><article><span>02</span><div><h3>Review & manage</h3><p>Move requests through review and approval while keeping customer and loan details together.</p></div><ArrowRight /></article><article><span>03</span><div><h3>Track & learn</h3><p>Record repayments, follow collections and use reports to understand portfolio performance.</p></div><ArrowRight /></article></div>
      </section>

      <section className="pc-modules"><div className="pc-modules-heading"><div><p className="pc-eyebrow">A PRACTICAL TOOLKIT</p><h2>One platform.<br /><em>Connected modules.</em></h2></div><p>Set up a foundation for the workflows your team manages every day, with room to tailor the system to your institution.</p></div><div className="pc-module-list">{modules.map((module, i) => <div key={module}><span>0{i + 1}</span><strong>{module}</strong><ArrowRight size={17} /></div>)}</div><div className="pc-module-note"><LockKeyhole size={18} /><span>Roles, permissions and audit logs help support accountable operations.</span></div></section>

      <section className="pc-proof-section"><div className="pc-proof-image"><img src={asset("/images/product-applications.png")} alt="ProCorporate application workspace with search and review filters" /></div><div className="pc-proof-copy"><p className="pc-eyebrow">IN USE WITH LENDING TEAMS</p><h2>Built for real lending operations.</h2><p>ProCorporate is currently used in connection with Renmal Capital Limited, where the public website can feed customer interest and applications into the internal operations workflow.</p><div className="pc-client"><Building2 size={20} /><span><small>CURRENT IMPLEMENTATION</small><strong>Renmal Capital Limited</strong></span><ArrowRight size={17} /></div><p className="pc-footnote">Each deployment can be configured around an institution’s branding, processes and website connection.</p></div></section>

      <section className="pc-cta" id="contact"><div className="pc-cta-orbit pc-orbit-one"/><div className="pc-cta-orbit pc-orbit-two"/><div className="pc-cta-content"><p className="pc-eyebrow pc-eyebrow-light"><span /> YOUR OPERATIONS, CONNECTED</p><h2>Let’s shape a better<br />way to manage lending.</h2><p>See how ProCorporate could fit your institution’s workflows, reporting needs and customer application channels.</p><a className="pc-button pc-button-gold" href="mailto:ngowelak@gmail.com?subject=ProCorporate%20platform%20discussion">Book a product conversation <ArrowRight size={18} /></a></div><div className="pc-cta-contact"><span>START A CONVERSATION</span><a href="mailto:ngowelak@gmail.com">ngowelak@gmail.com</a><a href="tel:+265882549277">+265 882 549 277</a><a href="tel:+265981954171">+265 981 954 171</a></div></section>

      <footer className="pc-footer"><a className="pc-brand pc-footer-brand" href="#top"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></a><p>Digital operations for microfinance institutions.</p><div className="pc-footer-links"><a href="#platform">Platform</a><a href="#capabilities">Capabilities</a><a href="#how-it-works">How it works</a><a href="#contact">Contact</a></div><span className="pc-copyright">© {new Date().getFullYear()} ProCorporate · A product by Afrisoft</span><div className="pc-legal-links"><Link href="/privacy/">Privacy Policy</Link><Link href="/terms/">Terms of Use</Link></div></footer>
    </main>
  );
}
