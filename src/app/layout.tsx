import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Chris Maffei | Frontend Software Engineer",
  description:
    "Frontend Software Engineer based in Atlanta, GA, specializing in React, Next.js, TypeScript, responsive web development, and interactive digital experiences.",

  keywords: [
    "Chris Maffei",
    "Christian Maffei",
    "Frontend Software Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Developer",
    "Atlanta Software Engineer",
    "UI Development",
  ],

  authors: [{ name: "Chris Maffei" }],
  creator: "Chris Maffei",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Chris Maffei | Frontend Software Engineer",
    description:
      "Building modern, interactive digital experiences where thoughtful design meets functional code.",
    siteName: "Chris Maffei",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Chris Maffei | Frontend Software Engineer",
    description:
      "Building modern, interactive digital experiences.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
