import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GroceryStore",
        "@id": `${siteOrigin}/#grocerystore`,
        name: BUSINESS.name,
        alternateName: "Saigon Market Roanoke",
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$–$$",
        telephone: BUSINESS.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Wednesday", "Thursday", "Saturday"],
            opens: "10:00",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "15:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "10:00",
            closes: "19:00",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Family-owned neighborhood grocery", value: true },
          { "@type": "LocationFeatureSpecification", name: "Fresh Vietnamese herbs and produce", value: true },
          { "@type": "LocationFeatureSpecification", name: "Special ingredient sourcing inquiries", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-site parking", value: true },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#grocerystore` },
      },
    ],
  };
}
