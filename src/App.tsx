import { useState, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
  MapPin,
  Activity,
} from 'lucide-react';
import { contact, services, projects, projectPath, servicePath, type Project, type Service } from './content';
import type { Page } from './pages';
import { Hero, Photo, ProjectGrid } from './Projects';
import Legal from './Legal';

function Logo() {
  return (
    <a className="brand" href="/">
      <img src="/pvd.svg" alt="PVD Enginyeria" width="270" height="25" />
    </a>
  );
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="skip" href="#contingut">
        Ves al contingut
      </a>
      <div className="wrap bar">
        <Logo />
        <button
          ref={menu}
          className="toggle"
          aria-expanded={open}
          aria-label={open ? 'Tanca el menú' : 'Obre el menú'}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Principal" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="/" aria-current={page.path === '/' ? 'page' : undefined}>
            Inici
          </a>
          <a href="/#serveis" className={page.service ? 'selected' : ''}>
            Serveis <ChevronDown size={15} />
          </a>
          <a href="/projectes/" className={page.path.startsWith('/projectes/') ? 'selected' : ''}>
            Projectes
          </a>
          <a href="/#proces">Com treballem</a>
          <a href="/contacte/" className="btn dark">
            Contacte <ArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <Logo />
          <div>
            <a href="/#serveis">Serveis</a>
            <a href="/projectes/">Projectes</a>
            <a href="/contacte/">Contacte</a>
          </div>
        </div>
        <div className="footer-base">
          <span>© PVD Enginyeria · Ripoll, Girona</span>
          <div>
            <a href="/avis-legal/">Avís legal</a>
            <a href="/privacitat/">Privacitat i galetes</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Contact({ full = false, note, subject }: { full?: boolean; note?: string; subject?: string }) {
  const Heading = full ? 'h1' : 'h2';
  const mailto =
    'mailto:' +
    contact.email +
    '?subject=' +
    encodeURIComponent('Consulta · ' + (subject || 'Projecte energètic'));
  return (
    <section id="contacte" className={'contact section' + (full ? ' full' : '')}>
      <div className="wrap">
        <div>
          <p className="eyebrow">Contacte</p>
          <Heading>Estudiem el teu projecte?</Heading>
          <p className="intro">
            {note ||
              'Explica’ns què vols fer i a quin municipi. Si tens fotos o dades de consum, les pots adjuntar al correu.'}
          </p>
          <p className="location">
            <MapPin size={19} />
            {contact.address}
          </p>
        </div>
        <div className="channels">
          <a href={contact.phone}>
            <Phone />
            {contact.tel}
            <ArrowUpRight />
          </a>
          <a href={mailto}>
            <Mail />
            {contact.email}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <section className="wrap section" id="serveis">
        <p className="eyebrow">Serveis</p>
        <h2>Solucions energètiques integrals</h2>
        <div className="service-grid">
          {services.map((s) => (
            <a key={s.slug} href={servicePath(s)}>
              <div className="flex items-center justify-between">
                <s.icon className="symbol" />
                <ArrowUpRight />
              </div>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
            </a>
          ))}
        </div>
        <a className="follow" href="/contacte/">
          <Activity />
          <span>
            <strong>Manteniment i monitorització</strong> · Revisem la producció i detectem incidències en
            instal·lacions en servei.
          </span>
          <ArrowUpRight />
        </a>
      </section>
      <section className="mist section" id="installacions">
        <div className="wrap">
          <p className="eyebrow">Obres de PVD</p>
          <div className="section-title">
            <h2>Projectes destacats</h2>
            <a href="/projectes/" className="more">
              Tots els projectes <ArrowRight />
            </a>
          </div>
          <ProjectGrid featured />
        </div>
      </section>
      <section className="wrap section process" id="proces">
        <div className="frame">
          <Photo p={projects[4]} card />
        </div>
        <div>
          <p className="eyebrow">Com treballem</p>
          <h2>De la primera visita a la posada en marxa</h2>
          <ol>
            <li>
              <h3>Estudiem el consum</h3>
              <p>
                Revisem les factures i visitem l’emplaçament per saber què necessites i de quin espai
                disposes.
              </p>
            </li>
            <li>
              <h3>Dissenyem i instal·lem</h3>
              <p>Comparem alternatives, preparem el pressupost i ens encarreguem de l’execució de l’obra.</p>
            </li>
            <li>
              <h3>Legalitzem i fem el seguiment</h3>
              <p>Fem les proves, tramitem la documentació i t’ensenyem a controlar la instal·lació.</p>
            </li>
          </ol>
        </div>
      </section>
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}

function ProjectPage({ p }: { p: Project }) {
  const service = services.find((s) => s.slug === p.service)!;
  return (
    <>
      <article className="wrap section detail">
        <a href="/projectes/" className="more">
          <ArrowLeft />
          Tots els projectes
        </a>
        <div className="detail-grid">
          <div className="frame">
            <Photo p={p} />
          </div>
          <div>
            <p className="eyebrow">{p.category}</p>
            <h1>{p.name}</h1>
            <p className="location">
              <MapPin size={18} />
              {p.town} · {p.region}
            </p>
            <div className="specs">
              <strong>{p.power}</strong>
              <span>{p.spec}</span>
              <span>{p.extra}</span>
            </div>
            <p>{p.text}</p>
            <p>{p.detail}</p>
            <a className="more" href={servicePath(service)}>
              {service.name}
              <ArrowRight />
            </a>
          </div>
        </div>
      </article>
      <Contact subject={p.name + ' a ' + p.town} />
    </>
  );
}

function ServicePage({ s }: { s: Service }) {
  const project = projects.find((p) => p.id === s.project);
  return (
    <>
      <section className="mist">
        <div className="wrap section service-head">
          <div>
            <a className="more" href="/#serveis">
              <ArrowLeft />
              Tots els serveis
            </a>
            <h1>{s.name}</h1>
            <p className="intro">{s.intro}</p>
            <a href="#contacte" className="btn dark">
              Demana pressupost <ArrowUpRight />
            </a>
          </div>
          {project ? (
            <a className="sample" href={projectPath(project)}>
              <div className="frame">
                <Photo p={project} />
              </div>
              <span className="more">
                {project.name} · {project.town}
                <ArrowUpRight />
              </span>
            </a>
          ) : (
            <div className="diagram">
              <s.icon strokeWidth={1} aria-hidden="true" />
            </div>
          )}
        </div>
      </section>
      <section className="wrap section">
        <p className="eyebrow">Com treballem</p>
        <ol className="steps">
          {s.steps.map(([title, text]) => (
            <li key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Contact note={s.ask} subject={s.name} />
      <div className="wrap more-services">
        {services
          .filter((item) => item !== s)
          .map((item) => (
            <a key={item.slug} className="more" href={servicePath(item)}>
              {item.name}
              <ArrowUpRight />
            </a>
          ))}
      </div>
    </>
  );
}

function Body({ page }: { page: Page }) {
  if (page.project) return <ProjectPage p={page.project} />;
  if (page.service) return <ServicePage s={page.service} />;
  switch (page.path) {
    case '/':
      return <Home />;
    case '/projectes/':
      return (
        <section className="wrap section archive">
          <p className="eyebrow">Obres de PVD</p>
          <h1>Projectes</h1>
          <ProjectGrid />
        </section>
      );
    case '/contacte/':
      return <Contact full />;
    case '/avis-legal/':
    case '/privacitat/':
      return <Legal privacy={page.path === '/privacitat/'} />;
    default:
      return (
        <div className="wrap section">
          <h1>Pàgina no trobada</h1>
          <a href="/" className="more">
            <ArrowLeft />
            Torna a l’inici
          </a>
        </div>
      );
  }
}

export default function App({ page }: { page: Page }) {
  return (
    <>
      <Header page={page} />
      <main id="contingut">
        <Body page={page} />
      </main>
      <Footer />
    </>
  );
}
