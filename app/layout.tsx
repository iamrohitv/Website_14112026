import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hobbes — Run Conversational Product Demos, 24/7",
  description:
    "Hobbes runs product demos the way your best rep would, without asking for a meeting.",
  icons: {
    icon: "/images/logo.svg",
  },
  openGraph: {
    title: "Hobbes — Run Conversational Product Demos, 24/7",
    description:
      "Hobbes runs product demos the way your best rep would, without asking for a meeting.",
    siteName: "Hobbes",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
