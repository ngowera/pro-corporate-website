import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Terms of Use | ProCorporate",
  description: "Terms for using the ProCorporate website and platform.",
};

export default function TermsPage() {
  return (
    <main className="pc-site pc-legal-page">
      <header className="pc-nav">
        <Link className="pc-brand" href="/" aria-label="ProCorporate home"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></Link>
        <Link className="pc-nav-cta" href="/">Back to home <ArrowUpRight size={16} /></Link>
      </header>
      <section className="pc-legal-hero"><Link className="pc-back-link" href="/"><ArrowLeft size={15} /> Back to ProCorporate</Link><p className="pc-eyebrow"><span /> USING THE PLATFORM</p><h1>Terms of <em>Use</em></h1><p>These terms cover use of the ProCorporate public website and provide a general starting point for platform discussions.</p><span className="pc-legal-date">Last updated: 25 December 2026</span></section>
      <article className="pc-legal-content">
        <section><span>01</span><div><h2>Who these terms apply to</h2><p>These terms apply to visitors of this website. Access to the ProCorporate platform by a microfinance institution and its staff is also subject to the institution’s separate subscription, implementation or service agreement. If that agreement conflicts with these website terms, the signed service agreement governs platform access.</p></div></section>
        <section><span>02</span><div><h2>What ProCorporate provides</h2><p>ProCorporate is software designed to help financial institutions organize applications, customer records, loans, repayments, collections, operational activity and reporting. Features, configuration, availability and support may vary by deployment and are described in the applicable service agreement.</p><p>ProCorporate is a technology product. It is not itself a lender, bank, financial adviser or credit broker, and it does not make lending decisions for institutions.</p></div></section>
        <section><span>03</span><div><h2>Institution responsibilities</h2><p>Each institution remains responsible for its lending products, eligibility rules, approvals, customer communications, rates and fees, collections, recordkeeping and compliance with laws that apply to its business. Institutions must ensure they have a proper basis and any required permissions to enter or process information in the platform.</p><p>Institutions are responsible for managing staff access, keeping account credentials secure and promptly notifying the platform operator about suspected unauthorized access.</p></div></section>
        <section><span>04</span><div><h2>Acceptable use</h2><p>You may use the website and platform only for lawful business purposes and in line with your organization’s access rights. You must not attempt to disrupt or compromise the service, access another organization’s records without authorization, upload malicious code, or use the service to violate another person’s rights or applicable law.</p></div></section>
        <section><span>05</span><div><h2>Information and privacy</h2><p>Information submitted through the public website is handled as described in the <Link href="/privacy">Privacy Policy</Link>. For customer and borrower information entered by an institution, that institution is responsible for its collection and use. Platform data handling, security, retention and support arrangements should be set out in the institution’s service agreement.</p></div></section>
        <section><span>06</span><div><h2>Ownership and license</h2><p>ProCorporate and its underlying software, branding and materials belong to their respective owners. Subject to the applicable service agreement, an institution may use the platform for its internal business operations during its authorized access period. These terms do not transfer ownership of the software or grant rights beyond that access.</p></div></section>
        <section><span>07</span><div><h2>Availability and changes</h2><p>We may update, maintain or change the website and platform over time. We will make reasonable efforts to keep services available, but uninterrupted access cannot be guaranteed. Any service levels, maintenance commitments or support response times are governed by the institution’s service agreement.</p></div></section>
        <section><span>08</span><div><h2>Disclaimers and liability</h2><p>The website provides general product information. It does not replace an institution’s own operational, financial, legal or compliance judgment. To the extent allowed by applicable law, the website is provided as available, and ProCorporate does not promise that every feature will be suitable for every institution.</p><p>Nothing in these terms limits responsibility where the law does not allow that limitation. Any agreed liability limits for platform services are set out in the applicable service agreement.</p></div></section>
        <section><span>09</span><div><h2>Suspension and termination</h2><p>Access may be suspended where reasonably necessary to protect users, the service or information, address misuse, or comply with law. Platform access can be ended in accordance with the relevant service agreement. Institutions should follow their agreed export and transition process for records when service ends.</p></div></section>
        <section><span>10</span><div><h2>Questions and updates</h2><p>For questions about these terms or a platform discussion, contact <a href="mailto:ngowelak@gmail.com">ngowelak@gmail.com</a> or call <a href="tel:+265882549277">+265 882 549 277</a>. These terms may be updated from time to time; the current version and its date will appear here.</p></div></section>
      </article>
      <footer className="pc-legal-footer"><Link className="pc-brand pc-footer-brand" href="/"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></Link><div><Link href="/privacy">Privacy Policy</Link><Link href="/terms" aria-current="page">Terms of Use</Link><Link href="/">Home</Link></div><span>© {new Date().getFullYear()} ProCorporate · Developed by Nyenyezi Technologies</span></footer>
    </main>
  );
}
