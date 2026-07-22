import { Helmet } from "react-helmet-async";

const SITE_URL = "https://alpyshikara.com";
const SITE_NAME = "Alpy Shikara";
const DEFAULT_IMAGE = `${SITE_URL}/icon.png`;

export default function SEO({
  title,
  description,
  keywords = "",
  path = "/",
  image = DEFAULT_IMAGE,
}) {
  const fullTitle = title.includes("Alpy Shikara")
    ? title
    : `${title} | Alpy Shikara`;

  const canonical = `${SITE_URL}${path}`;

  const imageUrl = image.startsWith("http")
    ? image
    : `${SITE_URL}${image}`;

  return (
    <Helmet prioritizeSeoTags>
      {/* Basic SEO */}

      <html lang="en" />

      <title>{fullTitle}</title>

      <meta name="description" content={description} />

      {keywords && <meta name="keywords" content={keywords} />}

      <meta name="author" content="Alpy Shikara" />

      <meta
        name="robots"
        content="index, follow, max-image-preview:large"
      />

      <meta
        name="googlebot"
        content="index, follow, max-image-preview:large"
      />

      <meta name="theme-color" content="#153B32" />

      <link rel="canonical" href={canonical} />

      {/* Open Graph */}

      <meta property="og:type" content="website" />

      <meta property="og:site_name" content={SITE_NAME} />

      <meta property="og:title" content={fullTitle} />

      <meta property="og:description" content={description} />

      <meta property="og:url" content={canonical} />

      <meta property="og:image" content={imageUrl} />

      <meta
        property="og:image:alt"
        content="Alpy Shikara - Private Shikara Rides in Alappuzha"
      />

      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta name="twitter:title" content={fullTitle} />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={imageUrl}
      />

      {/* JSON-LD */}

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/#business`,
          name: "Alpy Shikara",
          url: SITE_URL,
          image: imageUrl,
          logo: `${SITE_URL}/logo.png`,
          description:
            "Private shikara rides, backwater cruises, sunrise tours, sunset cruises and village experiences in Alappuzha, Kerala.",
          telephone: "+91-XXXXXXXXXX",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Alappuzha",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
          areaServed: "Alappuzha",
          priceRange: "₹₹",
          sameAs: [],
        })}
      </script>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: "Alpy Shikara",
          description:
            "Experience private shikara rides across the beautiful backwaters of Alappuzha including sunrise cruises, sunset cruises, village tours and canal rides.",
          image: imageUrl,
          url: canonical,
        })}
      </script>
    </Helmet>
  );
}