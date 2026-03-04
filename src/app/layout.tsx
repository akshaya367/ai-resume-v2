import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResumeAI — Create Professional Resumes with AI",
  description:
    "Build stunning, ATS-friendly resumes in seconds using advanced AI. Free, fast, and beautifully formatted.",
  keywords: ["resume", "AI resume", "resume builder", "ATS resume", "free resume maker"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased text-white selection:bg-brand/40 selection:text-white min-h-screen`}
      >
        <Navbar />
        <div className="pt-16">{children}</div>
      </body>
    </html>
  );
}
