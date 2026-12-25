import type { Metadata } from "next";
import "./globals.css";
import "./nubian.css";
import "./loan-calculator.css";
import "./nubian-brand.css";
import "./loan-application.css";
import "./nubian-calculator.css";
import "./nubian-logo.css";
import "./procorporate.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "ProCorporate | Digital lending operations for microfinance",
  description:
    "ProCorporate helps microfinance institutions manage applications, customers, loans, repayments, collections and reporting in one connected platform.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
