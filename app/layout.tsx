import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Analytics } from "@vercel/analytics/react";
import AuthProviders from "@/components/AuthProviders";

// Global styles (Next.js requires global CSS in the root layout)
import "../src/index.css";
import "../src/App.css";
import "../src/components/styles/About.css";
import "../src/components/styles/Career.css";
import "../src/components/styles/CommandPalette.css";
import "../src/components/styles/Contact.css";
import "../src/components/styles/Cursor.css";
import "../src/components/styles/GitHubActivity.css";
import "../src/components/styles/Landing.css";
import "../src/components/styles/Loading.css";
import "../src/components/styles/Navbar.css";
import "../src/components/styles/NotFound.css";
import "../src/components/styles/ScrollProgress.css";
import "../src/components/styles/Skills.css";
import "../src/components/styles/SocialIcons.css";
import "../src/components/styles/style.css";
import "../src/components/styles/WhatIDo.css";
import "../src/components/styles/Work.css";
import "../src/admin/styles/Admin.css";
import "../src/components/styles/Responsive.css";

export const metadata: Metadata = {
  title: "Chaudhary Hassan Abbas — Full Stack Engineer & AI Developer",
  description:
    "Full stack engineer and AI developer building production-ready web applications, voice AI platforms, and scalable systems.",
  icons: {
    icon: "/images/profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={GeistSans.variable}>
      <body>
        <AuthProviders>{children}</AuthProviders>
        <Analytics />
      </body>
    </html>
  );
}
