import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fazley Rabbi | Software Engineer",
  description:
    "Software Engineer with 5+ years of experience architecting scalable backend systems using Java, Spring Boot, and Microservices.",
  keywords: [
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Backend Developer",
    "Portfolio",
  ],
  authors: [{ name: "Fazley Rabbi" }],
  openGraph: {
    title: "Fazley Rabbi | Software Engineer",
    description:
      "Software Engineer with 5+ years of experience architecting scalable backend systems using Java, Spring Boot, and Microservices.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full font-sans bg-[#060b18]">{children}</body>
    </html>
  );
}
