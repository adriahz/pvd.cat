import type { LucideIcon } from 'lucide-react';
import {
  BatteryCharging,
  Cable,
  ClipboardCheck,
  Factory,
  Home,
  Leaf,
  PlugZap,
  Snowflake,
  Sun,
  ThermometerSun,
  Trees,
  Wrench,
} from 'lucide-react';
import generalJson from '../content/general.json';
import portadaJson from '../content/portada.json';
import projectesJson from '../content/projectes.json';
import serveisJson from '../content/serveis.json';

// El contingut és a `content/*.json` i el valida `scripts/validate.mjs` abans de compilar.
// Aquí només hi ha els tipus i els valors que se’n deriven.

/** Amplada en píxels i camí de cada versió, de petita a gran. */
export type PhotoFile = [number, string];
export interface Photo {
  alt: string;
  /** Municipi de la instal·lació. Surt al peu de la fotografia. */
  place?: string;
  files: PhotoFile[];
  /** Punt focal en % (ordinador i mòbil). Sense valor, el que marca el full d’estils. */
  focus?: [number, number];
  focusMobile?: [number, number];
}
export interface Step {
  title: string;
  text: string;
}
export interface Seo {
  title?: string;
  description?: string;
}
export interface Service {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  intro: string;
  steps: Step[];
  ask: string;
  photo: Photo | null;
  projects: string[];
  seo?: Seo;
}
/** Un tipus de projecte. Les fotografies són d’instal·lacions fetes, que poden ser de llocs diferents. */
export interface Project {
  slug: string;
  name: string;
  /** La primera dada és la destacada, les dues següents l’acompanyen i la resta va a la fitxa. */
  specs: { label: string; value: string }[];
  text: string;
  detail: string;
  photo: Photo;
  gallery: Photo[];
  services: string[];
  featured: boolean;
  seo?: Seo;
}
export interface Slide {
  photo: Photo;
  /** Tipus de projecte que obre la fotografia. */
  project: string | null;
  /** Text propi. Sense text, el nom del tipus i el lloc de la fotografia. */
  text: string;
}
interface Portada {
  eyebrow: string;
  title: string;
  intro: string;
  buttons: { text: string; href: string }[];
  slides: Slide[];
}
interface General {
  brand: { name: string; logo: string; width: number; height: number };
  contact: Record<
    'tel' | 'phone' | 'email' | 'street' | 'postalCode' | 'town' | 'region' | 'company' | 'nif',
    string
  >;
  social: { name: string; url: string }[];
  home: Record<
    | 'servicesEyebrow'
    | 'servicesTitle'
    | 'careTitle'
    | 'careText'
    | 'projectsEyebrow'
    | 'projectsTitle'
    | 'processEyebrow'
    | 'processTitle',
    string
  > & { processSteps: Step[]; processPhoto: Photo };
  contactBlock: { title: string; text: string };
  footer: string;
  legal: { notice: string; privacy: string };
  seo: Record<'home' | 'projects' | 'contact' | 'notice' | 'privacy', Required<Seo>> & { image: string };
  redirects: { from: string; to: string }[];
}

export const general = generalJson as unknown as General;
export const portada = portadaJson as unknown as Portada;
export const services = serveisJson as unknown as Service[];
export const projects = projectesJson as unknown as Project[];

const c = general.contact;
export const contact = {
  ...c,
  phone: 'tel:' + c.phone,
  address: c.street + ' · ' + c.postalCode + ' ' + c.town + ' (' + c.region + ')',
};

export const icons: Record<string, LucideIcon> = {
  sun: Sun,
  factory: Factory,
  thermometer: ThermometerSun,
  battery: BatteryCharging,
  trees: Trees,
  cable: Cable,
  clipboard: ClipboardCheck,
  home: Home,
  plug: PlugZap,
  snow: Snowflake,
  wrench: Wrench,
  leaf: Leaf,
};

export const projectPath = (p: Project) => '/projectes/' + p.slug + '/';
export const servicePath = (s: Service) => '/' + s.slug + '/';
export const findProject = (slug: string | null) => projects.find((p) => p.slug === slug);
export const projectsOf = (s: Service) =>
  s.projects.map(findProject).filter((p): p is Project => p !== undefined);
export const servicesOf = (p: Project) =>
  p.services
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => s !== undefined);
export const servicePhoto = (s: Service) => s.photo ?? projectsOf(s)[0]?.photo;
/** La versió més gran d’una fotografia. */
export const largest = (p: Photo) => p.files[p.files.length - 1][1];
