import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://apnakharcha.com'),
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  title: {
    default: "Apna Kharcha - Room, Expense & Task Management for Students",
    template: "%s | Apna Kharcha",
  },
  description:
    "The ultimate room, expense, and task management app designed specifically for students. Track expenses, split bills, manage tasks, and find roommates - all in one place. Free forever for students.",
  keywords: [
    "expense management",
    "student expenses",
    "roommate expenses",
    "bill splitting",
    "task management",
    "room management",
    "student app",
    "expense tracker",
    "roommate finder",
  ],
  authors: [{ name: "Apna Kharcha" }],
  creator: "Apna Kharcha",
  publisher: "Apna Kharcha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://apnakharcha.com",
    siteName: "Apna Kharcha",
    title: "Apna Kharcha - Room, Expense & Task Management for Students",
    description:
      "The ultimate room, expense, and task management app designed specifically for students. Free forever for students.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Apna Kharcha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apna Kharcha - Room, Expense & Task Management for Students",
    description:
      "The ultimate room, expense, and task management app designed specifically for students.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#f7f5f2] text-ink relative overflow-x-hidden">
        <div className="pointer-events-none absolute -top-40 -left-40 hidden sm:block h-[520px] w-[520px] rounded-full bg-gradient-to-br from-blue-200/60 via-white to-emerald-100 blur-3xl" />
        <div className="pointer-events-none absolute top-32 right-[-120px] hidden sm:block h-[420px] w-[420px] rounded-full bg-gradient-to-br from-amber-200/70 via-white to-blue-100 blur-3xl" />
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
