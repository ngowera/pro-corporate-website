import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  FileBarChart,
  Layers3,
  LockKeyhole,
  Smartphone,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const androidDownloadUrl = "https://pro-corporate.en.uptodown.com/android";

export const metadata: Metadata = {
  title: "Platform | ProCorporate Lending Management",
  description:
    "Explore ProCorporate lending, accounting, collections, reporting, automation and security features for microfinance institutions and lending teams.",
};

const featureGroups = [
  {
    id: "lending",
    number: "01",
    icon: ClipboardList,
    title: "Core lending & portfolio management",
    summary:
      "Manage the borrower journey from application and approval through repayment, collections and portfolio review.",
    features: [
      {
        title: "Executive dashboard",
        description:
          "Monitor business activity, portfolio performance and key financial metrics at a glance.",
      },
      {
        title: "Loan applications & workflows",
        description:
          "Create, review and inspect applications as borrowers move through approval pipelines.",
      },
      {
        title: "Customer management",
        description:
          "Maintain centralized borrower profiles, credit history and individual account records.",
      },
      {
        title: "End-to-end loan tracking",
        description:
          "Manage loan terms, repayment schedules, extensions, restructures and account archiving.",
      },
      {
        title: "Repayments & reminders",
        description:
          "Record and verify repayments with scheduled payments and borrower reminders.",
      },
      {
        title: "Collections & arrears",
        description:
          "Track overdue accounts with collection cases, case progress and configurable penalties.",
      },
    ],
  },
  {
    id: "operations",
    number: "02",
    icon: Building2,
    title: "Accounting, operations & branches",
    summary:
      "Coordinate financial records, staff and activity across one branch or a growing network.",
    features: [
      {
        title: "Built-in accounting",
        description:
          "Use a dedicated accounting dashboard and general ledger to support accurate, audit-ready books.",
      },
      {
        title: "Branch & staff management",
        description:
          "Manage branches, assign loan officers and staff, and monitor day-to-day operations.",
      },
      {
        title: "Multi-organization support",
        description:
          "Configure separate organizations, review join requests and manage access across organizations.",
      },
      {
        title: "Reports & analytics",
        description:
          "Review loans, customers, branches, loan officers, collections, portfolio health, credit risk, revenue and growth.",
      },
    ],
  },
  {
    id: "automation",
    number: "03",
    icon: LockKeyhole,
    title: "Automation, payments & security",
    summary:
      "Connect useful automations and payment workflows while giving teams clear, accountable access.",
    features: [
      {
        title: "Renmal AI Assistant",
        description:
          "Chat with the built-in AI service for assistance and insights within your workflow.",
      },
      {
        title: "Email & SMS messaging",
        description:
          "Configure alerts, email notifications and SMS workflows using the organization SMS wallet and sending service.",
      },
      {
        title: "Payment integrations",
        description:
          "Integrate Dodo Payments and its webhook services, as well as Airtel Money.",
      },
      {
        title: "Enterprise-grade security",
        description:
          "Use role-based access control, screen-level permissions, audit logs and active session tracking.",
      },
      {
        title: "Flexible system settings",
        description:
          "Customize loan rules, notifications, security, integrations and subscription plans for your policies.",
      },
    ],
  },
];

export default function PlatformPage() {
  return (
    <main className="pc-site pc-platform-page">
      <header className="pc-nav">
        <Link className="pc-brand" href="/" aria-label="ProCorporate home">
          <span className="pc-brand-mark"><span /></span>
          <span>pro<span className="pc-brand-light">corporate</span></span>
        </Link>
        <nav aria-label="Platform navigation">
          <a href="#features">Features</a>
          <Link href="/#capabilities">Capabilities</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <a className="pc-nav-cta" href={androidDownloadUrl} target="_blank" rel="noopener noreferrer">
          Download for Android <ArrowRight size={16} />
        </a>
        <a
          className="pc-mobile-menu"
          href={androidDownloadUrl}
          aria-label="Download ProCorporate for Android"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Smartphone />
        </a>
      </header>

      <section className="pc-platform-hero">
        <p className="pc-eyebrow"><span /> ONE CONNECTED LENDING PLATFORM</p>
        <h1>Every part of lending, <em>working together.</em></h1>
        <p className="pc-platform-lead">
          ProCorporate is a lending management system for deposit-taking and
          non-deposit-taking MFIs, SACCOs, credit cooperatives and lending
          businesses. Bring lending, accounting, collections and team operations
          together, whether you manage one branch or a multi-organization network.
        </p>
        <div className="pc-platform-actions">
          <Link className="pc-button" href="/#contact">
            Talk to our team <ArrowRight size={18} />
          </Link>
          <a className="pc-quiet-link" href={androidDownloadUrl} target="_blank" rel="noopener noreferrer">
            Get the Android app <Smartphone size={17} />
          </a>
        </div>
        <div className="pc-platform-traits">
          <span><Check size={15} /> Lending lifecycle</span>
          <span><Check size={15} /> Accounting & operations</span>
          <span><Check size={15} /> Multi-branch support</span>
        </div>
      </section>

      <section className="pc-platform-details" id="features">
        {featureGroups.map(({ id, number, icon: Icon, title, summary, features }) => (
          <article className="pc-platform-group" id={id} key={id}>
            <div className="pc-platform-group-heading">
              <span className="pc-cap-icon"><Icon size={21} /></span>
              <p className="pc-eyebrow">PLATFORM AREA {number}</p>
              <h2>{title}</h2>
              <p>{summary}</p>
            </div>
            <div className="pc-platform-feature-content">
              <div className="pc-platform-feature-grid">
                {features.map(({ title: featureTitle, description }) => (
                  <section className="pc-platform-feature" key={featureTitle}>
                    <h3>{featureTitle}</h3>
                    <p>{description}</p>
                  </section>
                ))}
              </div>
              {id === "lending" && (
                <figure className="pc-platform-preview">
                  <Image
                    src="/images/repayment-collections-overview.jpeg"
                    alt="ProCorporate repayment dashboard showing expected and collected amounts, remaining balance, collection rate, and payment filters"
                    width={715}
                    height={817}
                    loading="lazy"
                    unoptimized
                  />
                  <figcaption>Repayment overview and collection activity</figcaption>
                </figure>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="pc-platform-availability">
        <div>
          <p className="pc-eyebrow pc-eyebrow-light"><span /> CROSS-PLATFORM AVAILABILITY</p>
          <h2>Work across Android, web and macOS.</h2>
          <p>
            Built with Flutter for responsive performance across the devices your
            lending team uses.
          </p>
        </div>
        <div className="pc-platform-availability-icons">
          <span><Smartphone /> Android</span>
          <span><Layers3 /> Web</span>
          <span><UsersRound /> macOS</span>
          <span><FileBarChart /> Lending operations</span>
        </div>
      </section>

      <aside className="pc-platform-note">
        Certain features, payment gateways and messaging tools depend on backend
        configuration, organization setup and assigned user permissions.
      </aside>

      <footer className="pc-footer">
        <Link className="pc-brand pc-footer-brand" href="/">
          <span className="pc-brand-mark"><span /></span>
          <span>pro<span className="pc-brand-light">corporate</span></span>
        </Link>
        <p>Digital operations for microfinance institutions.</p>
        <div className="pc-footer-links">
          <Link href="/#capabilities">Capabilities</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <span className="pc-copyright">© {new Date().getFullYear()} ProCorporate · Developed by Nyenyezi Technologies</span>
        <div className="pc-legal-links">
          <Link href="/privacy/">Privacy Policy</Link>
          <Link href="/terms/">Terms of Use</Link>
        </div>
      </footer>
    </main>
  );
}
