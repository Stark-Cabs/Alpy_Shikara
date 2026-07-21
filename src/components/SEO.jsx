import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, path = '/', image = '/icon.png' }) {
  const fullTitle = `${title} | Alpy Shikara`;
  const url = `https://alpyshikara.com${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'TouristAttraction',
          name: 'Alpy Shikara',
          description:
            'Private shikara rides on the Alappuzha backwaters, departing from Punnamada Lake, Kerala.',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Alappuzha',
            addressRegion: 'Kerala',
            addressCountry: 'IN',
          },
          telephone: '+91-70123-45678',
          url: 'https://alpyshikara.com',
        })}
      </script>
    </Helmet>
  );
}
