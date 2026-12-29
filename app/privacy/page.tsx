import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | ProCorporate",
  description: "How ProCorporate handles information through its website and platform.",
};

export default function PrivacyPage() {
  return (
    <main className="pc-site pc-legal-page">
      <header className="pc-nav">
        <Link className="pc-brand" href="/" aria-label="ProCorporate home"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></Link>
        <Link className="pc-nav-cta" href="/">Back to home <ArrowUpRight size={16} /></Link>
      </header>
      <section className="pc-legal-hero"><Link className="pc-back-link" href="/"><ArrowLeft size={15} /> Back to ProCorporate</Link><p className="pc-eyebrow"><span /> YOUR INFORMATION</p><h1>Privacy <em>Policy</em></h1><p>This policy explains how information may be handled when you visit the ProCorporate website or contact us about the platform.</p><span className="pc-legal-date">Last updated: 25 December 2026</span></section>
      <article className="pc-legal-content">
        <section><span>01</span><div><h2>About this policy</h2><p>ProCorporate is a digital operations platform for microfinance institutions. This website is operated by Afrisoft / Kondwani Ngowela. This policy covers information collected through this public website and enquiries sent to the contact details published here.</p><p>When a financial institution uses ProCorporate to manage applicant, customer or loan information, that institution determines why the information is collected and how it is used. The institution is responsible for giving its customers the notices required for its services. ProCorporate may process that information to provide and support the platform under the institution’s instructions and its separate service arrangements.</p></div></section>
        <section><span>02</span><div><h2>Information you provide</h2><p>If you contact us, we may receive your name, email address, phone number, organization and the details you include in your message. We use those details to respond, discuss the platform, arrange a demonstration or provide requested support.</p><p>Please do not send borrower records, identity documents, account credentials or other sensitive customer information through this public website or ordinary email.</p></div></section>
        <section><span>03</span><div><h2>Information collected through the platform</h2><p>Depending on an institution’s setup and use of the service, ProCorporate may process information such as applicant and customer details, application records, loan information, repayment activity, staff account details and audit records. The institution using the platform is responsible for the information it enters and for setting appropriate access permissions.</p></div></section>
        <section><span>04</span><div><h2>How information is used</h2><p>Information may be used to respond to enquiries, provide and maintain the platform, help institutions manage their workflows, troubleshoot issues, protect the service and meet applicable legal obligations. We do not use borrower information to make lending decisions on behalf of an institution.</p></div></section>
        <section><span>05</span><div><h2>Sharing and service providers</h2><p>Information is not offered for sale. It may be shared with service providers who help operate or support the website or platform, with the institution that provided or controls the relevant information, when required by law, or when needed to protect the service and its users. Service providers should receive only the access needed for their work.</p></div></section>
        <section><span>06</span><div><h2>Security and retention</h2><p>Reasonable technical and organizational safeguards are used to protect information. No online service can promise absolute security. Information is kept for as long as needed for the purpose it was collected, the institution’s service arrangement, or applicable legal requirements. For platform records, retention and deletion arrangements should be agreed with the institution using the service.</p></div></section>
        <section><span>07</span><div><h2>Your choices and questions</h2><p>You can contact us to ask about information you provided directly through this website or to request correction or deletion where applicable. If your information is held by a microfinance institution using ProCorporate, please contact that institution first; it can direct requests about its customer records.</p><p>For privacy questions, email <a href="mailto:ngowelak@gmail.com">ngowelak@gmail.com</a> or call <a href="tel:+265882549277">+265 882 549 277</a>.</p></div></section>
        <section><span>08</span><div><h2>Updates to this policy</h2><p>This policy may be updated as the website or platform changes. The current version and its update date will be published on this page.</p></div></section>
      </article>
      <footer className="pc-legal-footer"><Link className="pc-brand pc-footer-brand" href="/"><span className="pc-brand-mark"><span /></span><span>pro<span className="pc-brand-light">corporate</span></span></Link><div><Link href="/privacy" aria-current="page">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/">Home</Link></div><span>© {new Date().getFullYear()} ProCorporate · Developed by Nyenyezi Technologies</span></footer>
    </main>
  );
}
