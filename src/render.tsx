import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { contact } from './content';
import { pages, getPage } from './pages';

export const routes = [...pages.map((p) => p.path), '/404/'];
export function render(path: string) {
  const page = getPage(path);
  const origin = 'https://pvd.cat';
  const title = page.title + (path === '/' ? '' : ' | PVD Enginyeria');
  const img = page.project?.id || page.service?.project || 7;
  const image = origin + '/media/' + img + '-1600.webp';
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'PVD Enginyeria',
    legalName: contact.company,
    url: origin,
    image,
    logo: origin + '/pvd.svg',
    telephone: contact.phone.slice(4),
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ctra. de Barcelona, 51',
      addressLocality: 'Ripoll',
      postalCode: '17500',
      addressRegion: 'Girona',
      addressCountry: 'ES',
    },
    areaServed: 'Catalunya',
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
