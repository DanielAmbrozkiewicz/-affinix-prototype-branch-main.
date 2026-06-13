import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Affinix Lead Intelligence",
  description: "Clickable desktop SaaS prototype for UK motor-dealership enquiry intelligence."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
