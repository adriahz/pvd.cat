import {
  general,
  projects,
  services,
  servicePath,
  projectPath,
  type Service,
  type Project,
} from './content';

export interface Page {
  path: string;
  title: string;
  description: string;
  service?: Service;
  project?: Project;
}

const seo = general.seo;
export const pages: Page[] = [
  { path: '/', ...seo.home },
  { path: '/projectes/', ...seo.projects },
  { path: '/contacte/', ...seo.contact },
  { path: '/avis-legal/', ...seo.notice },
  { path: '/privacitat/', ...seo.privacy },
  ...services.map((service) => ({
    path: servicePath(service),
    title: service.seo?.title || service.name + ' a Ripoll',
    description: service.seo?.description || service.summary + ' ' + service.ask,
    service,
  })),
  ...projects.map((project) => ({
    path: projectPath(project),
    title: project.seo?.title || project.name + ': instal·lacions fetes',
    description: project.seo?.description || project.text,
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
