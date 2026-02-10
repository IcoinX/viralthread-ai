import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ViralThread AI - Create Viral Threads That Convert",
  description:
    "Generate viral Twitter/X and Moltbook threads with AI. Schedule posts, track analytics, and grow your audience with proven templates.",
  keywords: [
    "viral threads",
    "twitter threads",
    "moltbook",
    "AI content",
    "social media",
    "thread generator",
    "content creator",
  ],
  authors: [{ name: "ViralThread AI" }],
  openGraph: {
    title: "ViralThread AI - Create Viral Threads That Convert",
    description:
      "Generate viral Twitter/X and Moltbook threads with AI. Schedule posts, track analytics, and grow your audience.",
    type: "website",
    url: "https://viralthread.ai",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ViralThread AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ViralThread AI - Create Viral Threads That Convert",
    description:
      "Generate viral Twitter/X and Moltbook threads with AI. Schedule posts, track analytics, and grow your audience.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
