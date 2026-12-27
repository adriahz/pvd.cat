import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { contact, general, largest, servicePhoto } from './content';
import { pages, getPage } from './pages';

export const routes = [...pages.map((p) => p.path), '/404/'];
export function render(path: string) {
  const page = getPage(path);
  const origin = 'https://pvd.cat';
  const title = page.title + (path === '/' ? '' : ' | PVD Enginyeria');
  const photo = page.project?.photo ?? (page.service && servicePhoto(page.service));
  const image = origin + (photo ? largest(photo) : general.seo.image);
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: general.brand.name,
    legalName: contact.company,
    url: origin,
    image,
    logo: origin + general.brand.logo,
    telephone: contact.phone.slice(4),
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.street,
      addressLocality: contact.town,
      postalCode: contact.postalCode,
      addressRegion: contact.region,
      addressCountry: 'ES',
    },
    areaServed: 'Catalunya',
    ...(general.social.length > 0 && { sameAs: general.social.map((s) => s.url) }),
  };
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      {path === '/404/' ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={origin + path} />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ca_ES" />
      <meta property="og:url" content={origin + path} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      {path === '/' && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }}
        />
      )}
    </>,
  );
  return { head, body: renderToString(<App page={page} />) };
}
