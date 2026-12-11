/** Indexable routes for prerender, sitemap, and llms.txt (must match App.jsx). */
export const SERVICE_SLUGS = [
  "enterprise-software-development",
  "ai-machine-learning-development",
  "cloud-devops-services",
  "mobile-app-development",
  "saas-product-development",
  "cms",
  "ecommerce-solutions",
  "dotnet-php-development",
  "edtech",
  "staffaugmentation",
  "sharepoint-office365",
];

export const PROJECT_SLUGS = [
  "dental-ai-detection-system",
  "ai-call-intelligence",
  "ai-based-image-recognition",
  "ai-alert-intelligence",
  "intelligent-3d-digital-twin",
  "insurance-policy-intelligence",
];

export const PRERENDER_ROUTES = [
  "/",
  "/about-us",
  "/services",
  "/contact",
  "/careers",
  "/projects",
  "/testimonial",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
];
