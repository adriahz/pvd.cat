import { projects, services, servicePath, projectPath, type Service, type Project } from './content';

export interface Page {
  path: string;
  title: string;
  description: string;
  service?: Service;
  project?: Project;
}

export const pages: Page[] = [
  {
    path: '/',
    title: 'PVD Enginyeria | Fotovoltaica i aerotèrmia a Ripoll',
    description:
      'Des de Ripoll, dissenyem, instal·lem i legalitzem sistemes fotovoltaics, aerotèrmia, bateries i punts de recàrrega per a habitatges i empreses de Catalunya.',
  },
  {
    path: '/projectes/',
    title: 'Projectes d’energia solar a Catalunya',
    description:
      'Fotografies i dades de projectes residencials, industrials i municipals al Ripollès, la Garrotxa i Osona.',
  },
  {
    path: '/contacte/',
    title: 'Contacte i pressupostos a Ripoll',
    description:
      'Parla amb PVD Enginyeria per telèfon o correu per estudiar la teva instal·lació i demanar pressupost.',
  },
  {
    path: '/avis-legal/',
    title: 'Avís legal',
    description: 'Identificació del titular i condicions d’ús del web de PVD Enginyeria.',
  },
  {
    path: '/privacitat/',
    title: 'Privacitat i galetes',
    description: 'Com es tracten les dades de contacte i navegació a pvd.cat.',
  },
  ...services.map((service) => ({
    path: servicePath(service),
    title: service.name + ' a Ripoll',
    description: service.summary + ' ' + service.ask,
    service,
  })),
  ...projects.map((project) => ({
    path: projectPath(project),
    title: project.name + ' · ' + project.town + ' · ' + project.power,
    description: project.text,
    project,
  })),
];
export function getPage(path: string) {
  let decoded;
  try {
    decoded = decodeURI(path);
  } catch {
    decoded = '/404/';
  }
  const clean = decoded
    .replace('instal·lacions-aillades', 'installacions-aillades')
    .replace(/index\.html$/, '')
    .replace(/\/?$/, '/');
  return (
    pages.find((p) => p.path === clean) ?? {
      path: '/404/',
      title: 'Pàgina no trobada',
      description: 'Torna a la pàgina d’inici de PVD Enginyeria.',
    }
  );
}
