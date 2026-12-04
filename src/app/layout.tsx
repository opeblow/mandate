import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mandate — Purchasing control for autonomous agents",
    template: "%s | Mandate",
  },
  description: "A prototype for policy-guided purchasing delegation. Explore the workflow without connecting a wallet or moving funds.",
  applicationName: "Mandate",
  openGraph: {
    title: "Mandate — Purchasing control for autonomous agents",
    description: "Delegate routine buying with clear rules, human oversight, and an honest security boundary.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
