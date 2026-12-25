import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { client } from "@/sanity/lib/client";
import { allCategoriesQuery } from "@/sanity/lib/queries";
import { Category } from "@/lib/types";

export const revalidate = 60;

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await client.fetch<Category[]>(allCategoriesQuery).catch(() => []);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Eriezon Crop Science India Pvt. Ltd.",
    url: "https://www.eriezon.in",
    logo: "https://www.eriezon.in/logo.jpg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-1800-569-1901",
      contactType: "customer service",
      areaServed: "IN",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sr. No. 153/17, Opposite Tip Top Hotel, Expressway, Gaurav Icon Tower",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411057",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <Header categories={categories} />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
