import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Solar Rooftop Studio | India Subsidy & Cost Calculator",
  description:
    "Interactive 3D rooftop solar simulator for all Indian state & UT capitals. Calculate panel wattage cost, PM Surya Ghar subsidy, EMI, net metering, and 25-year ROI in English & Hindi.",
  verification: {
    google: "oa2mEWOiFu2lICzBg0K2PGYrM8y7TU7B_QvZwe6LfYo",
  },
  openGraph: {
    title: "Solar Panel Calculator India – 3D Rooftop Design, Cost & Subsidy",
    description:
      "Simulate rooftop solar panels in 3D, check city-wise prices across India, calculate PM Surya Ghar subsidy, EMI & WhatsApp quotes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9022138363662378"
          crossOrigin="anonymous"
        />
        <meta name="google-site-verification" content="oa2mEWOiFu2lICzBg0K2PGYrM8y7TU7B_QvZwe6LfYo" />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}