import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudEngine Labs — Process-First DevSecOps Brochure",
  description: "Interactive brochure: Process-First SDLC Automation for Modern Software Teams. We help you deploy on Fridays, not fear them.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0066cc" />
      </head>
      <body className="bg-gradient-to-br from-white to-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
