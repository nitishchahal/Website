/** Canonical site URL and organization facts for SEO, schema, and LLMO. */
export const SITE_URL = "https://www.swapinfotech.com";

export const ORGANIZATION = {
  legalName: "SWAP INFOTECH PRIVATE LIMITED",
  name: "Swap Infotech",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo.svg`,
  email: "info@swapinfotech.com",
  telephone: "+91-93406-06911",
  linkedin: "https://www.linkedin.com/company/swapinfotechprivatelimited/",
  twitter: "https://twitter.com/swapinfotech",
  address: {
    streetAddress: "601, Atulya IT Park",
    addressLocality: "Indore",
    addressRegion: "MP",
    postalCode: "452014",
    addressCountry: "IN",
  },
  geo: {
    latitude: 22.7196,
    longitude: 75.8577,
  },
  foundingDate: "2012",
  areaServed: ["US", "AE", "AU", "GB", "NL", "IE", "IN"],
};

export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/ogimage.png`;
