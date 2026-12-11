import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { DEFAULT_OG_IMAGE, ORGANIZATION, SITE_URL } from "../config/site";
import { normalizeJsonLd } from "../utils/jsonLd";

const SEO = ({
  title,
  description,
  canonical,
  image,
  keywords,
  type = "website",
  twitterSite = "@swapinfotech",
  robots = "index, follow",
  titleSuffix = true,
  jsonLd,
}) => {
  const location = useLocation();

  const currentUrl = canonical || `${SITE_URL}${location.pathname}`;
  const defaultImage = DEFAULT_OG_IMAGE;

  const defaultTitle = "Swap Infotech | Enterprise Software & AI Development Company";
  const defaultDescription =
    "Swap Infotech is a global enterprise software, AI, and cloud solutions company serving USA, UAE, Europe and Australia.";

  const resolvedTitle = title
    ? titleSuffix
      ? `${title} | Swap Infotech`
      : title
    : defaultTitle;
  const resolvedDescription = description || defaultDescription;
  const resolvedImage = image || defaultImage;

  const structuredData = normalizeJsonLd(jsonLd);

  return (
    <Helmet prioritizeSeoTags>
      <title>{resolvedTitle}</title>

      <meta name="description" content={resolvedDescription} />
      <meta
        name="robots"
        content={
          robots === "index, follow"
            ? "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
            : robots
        }
      />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(", ")} />
      )}
      <meta name="author" content={ORGANIZATION.legalName} />
      <meta name="publisher" content={ORGANIZATION.name} />
      <link rel="canonical" href={currentUrl} />
      <link rel="alternate" type="text/plain" href={`${SITE_URL}/llms.txt`} title="LLM site context" />

      <meta name="geo.region" content="IN-MP" />
      <meta name="geo.placename" content={ORGANIZATION.address.addressLocality} />
      <meta
        name="geo.position"
        content={`${ORGANIZATION.geo.latitude};${ORGANIZATION.geo.longitude}`}
      />
      <meta
        name="ICBM"
        content={`${ORGANIZATION.geo.latitude}, ${ORGANIZATION.geo.longitude}`}
      />

      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={ORGANIZATION.name} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:secure_url" content={resolvedImage} />
      <meta property="og:image:alt" content={resolvedTitle} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:site" content={twitterSite} />

      {structuredData.map((block, index) => (
        <script key={`jsonld-${index}`} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
