import type { Metadata } from "next";
import { Manrope, Handlee } from "next/font/google";
import "./globals.scss";
import SmoothScroll from "@/components/SmoothScroll";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const handlee = Handlee({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-handlee",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eriezon.in"),
  title: {
    default: "Eriezon Crop Science India Pvt. Ltd.",
    template: "%s | Eriezon Crop Science India",
  },
  description:
    "ISO 9001:2015 certified agrochemical company committed to empowering farmers with crop protection solutions. Apply for distributorship today.",
  keywords: [
    "Eriezon Crop Science",
    "agrochemical company India",
    "distributorship agrochemical India",
    "crop protection solutions",
    "pesticides",
    "herbicides",
    "fungicides",
    "insecticides",
    "plant growth regulators",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.eriezon.in",
    siteName: "Eriezon Crop Science India Pvt. Ltd.",
    title: "Eriezon Crop Science India Pvt. Ltd.",
    description:
      "ISO 9001:2015 certified crop protection solutions: herbicides, insecticides, fungicides, seed treatments, and plant growth regulators.",
    images: [{ url: "/logo.jpg", alt: "Eriezon Crop Science India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eriezon Crop Science India Pvt. Ltd.",
    description:
      "ISO 9001:2015 certified agrochemical company empowering Indian farmers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${handlee.variable}`} suppressHydrationWarning>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
