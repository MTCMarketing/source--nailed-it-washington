import React from "react";
import { business, reviews } from "../data/site";

const TITLE = "Nailed it Contracting & Roofing LLC | Roofing Contractor in Sequim, WA";
const DESC =
  "Roofing, roof repairs, remodels, additions, concrete, siding and decks across Sequim and the Olympic Peninsula. 5.0 stars on Google. Call (360) 461-0404.";

export default function Seo({ title = TITLE, description = DESC }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: business.name,
    slogan: business.slogan,
    telephone: "+13604610404",
    description: DESC,
    address: { "@type": "PostalAddress", streetAddress: "173 McComb Ln", addressLocality: "Sequim", addressRegion: "WA", postalCode: "98382", addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: 48.0965092, longitude: -123.1361646 },
    areaServed: "Olympic Peninsula, WA",
    sameAs: [business.facebook],
    aggregateRating: { "@type": "AggregateRating", ratingValue: business.rating, reviewCount: business.reviewCount },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: 5 },
      reviewBody: r.text,
    })),
  };
  return (
    <>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#c8102e" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="/images/hero.webp" />
      <link rel="icon" href="/images/favicon.png" />
      <link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/images/hero.webp" as="image" />
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </>
  );
}
