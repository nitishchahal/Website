import { ORGANIZATION, SITE_URL } from "../config/site";

/** Resolve Vite asset paths or relative URLs to absolute canonical URLs. */
export function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return null;
  const value = String(pathOrUrl);
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  const path = value.startsWith("/") ? value : `/${value}`;
  return `${SITE_URL}${path}`;
}

export function organizationReference() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION.legalName,
    alternateName: ORGANIZATION.name,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: ORGANIZATION.logo,
    },
  };
}

export function breadcrumbList(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function webPageSchema({
  name,
  description,
  url,
  type = "WebPage",
  speakableSelectors = ["h1", "[data-speakable]"],
}) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${pageUrl}#webpage`,
    name,
    description,
    url: pageUrl,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
    publisher: organizationReference(),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: ORGANIZATION.name,
    description:
      "Enterprise software, AI, cloud, DevOps, and SaaS development company serving global clients.",
    publisher: organizationReference(),
    inLanguage: "en-US",
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#localbusiness`,
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    image: ORGANIZATION.logo,
    url: SITE_URL,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORGANIZATION.address.streetAddress,
      addressLocality: ORGANIZATION.address.addressLocality,
      addressRegion: ORGANIZATION.address.addressRegion,
      postalCode: ORGANIZATION.address.postalCode,
      addressCountry: ORGANIZATION.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ORGANIZATION.geo.latitude,
      longitude: ORGANIZATION.geo.longitude,
    },
    areaServed: ORGANIZATION.areaServed.map((code) => ({
      "@type": "Country",
      name: code,
    })),
    sameAs: [ORGANIZATION.linkedin, ORGANIZATION.twitter],
  };
}

export function normalizeJsonLd(jsonLd) {
  if (!jsonLd) return [];
  return Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : [jsonLd];
}
