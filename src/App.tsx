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
  type LucideProps,
} from 'lucide-react';
import {
  contact,
  general,
  icons,
  projectPath,
  projects,
  projectsOf,
  servicePath,
  servicePhoto,
  services,
  servicesOf,
  type Project,
  type Service,
} from './content';
import type { Page } from './pages';
import { Photo } from './Photo';
import { Gallery, Hero, Place, ProjectGrid } from './Projects';
import Legal from './Legal';

const { brand, home } = general;

function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Symbol = icons[name] ?? icons.sun;
  return <Symbol {...props} />;
}

function Logo() {
  return (
    <a className="brand" href="/">
      <img src={brand.logo} alt={brand.name} width={brand.width} height={brand.height} />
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
            {general.social.map((s) => (
              <a key={s.url} href={s.url} rel="me noopener">
                {s.name}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-base">
          <span>{general.footer}</span>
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
          <Heading>{general.contactBlock.title}</Heading>
          <p className="intro">{note || general.contactBlock.text}</p>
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
        <p className="eyebrow">{home.servicesEyebrow}</p>
        <h2>{home.servicesTitle}</h2>
        <div className="service-grid">
          {services.map((s) => (
            <a key={s.slug} href={servicePath(s)}>
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="symbol" />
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
            <strong>{home.careTitle}</strong> · {home.careText}
          </span>
          <ArrowUpRight />
        </a>
      </section>
      <section className="mist section" id="installacions">
        <div className="wrap">
          <p className="eyebrow">{home.projectsEyebrow}</p>
          <div className="section-title">
            <h2>{home.projectsTitle}</h2>
            <a href="/projectes/" className="more">
              Tots els projectes <ArrowRight />
            </a>
          </div>
          <ProjectGrid featured />
        </div>
      </section>
      <section className="wrap section process" id="proces">
        <div className="frame">
          <Photo photo={home.processPhoto} card />
        </div>
        <div>
          <p className="eyebrow">{home.processEyebrow}</p>
          <h2>{home.processTitle}</h2>
          <ol>
            {home.processSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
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
  const [main, ...rest] = p.specs;
  const lead = rest.slice(0, 2);
  const sheet = rest.slice(2);
  return (
    <>
      <article className="wrap section detail">
        <a href="/projectes/" className="more">
          <ArrowLeft />
          Tots els projectes
        </a>
        <div className="detail-grid">
          <div>
            <div className="frame">
              <Photo photo={p.photo} />
            </div>
            <Place photo={p.photo} />
          </div>
          <div>
            <p className="eyebrow">Tipus de projecte</p>
            <h1>{p.name}</h1>
            {main && (
              <div className="specs">
                <strong>{main.value}</strong>
                {lead.map((s) => (
                  <span key={s.label + s.value}>{s.value}</span>
                ))}
              </div>
            )}
            <p>{p.text}</p>
            {p.detail.split(/\n+/).map((text, i) => text && <p key={i}>{text}</p>)}
            {sheet.length > 0 && (
              <dl className="sheet">
                {sheet.map((s) => (
                  <div key={s.label + s.value}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {servicesOf(p).map((service) => (
              <a key={service.slug} className="more" href={servicePath(service)}>
                {service.name}
                <ArrowRight />
              </a>
            ))}
          </div>
        </div>
        {p.gallery.length > 0 && (
          <>
            <h2 className="gallery-title">Instal·lacions que hem fet</h2>
            <Gallery photos={p.gallery} />
          </>
        )}
      </article>
      <Contact subject={p.name} />
      <div className="wrap more-services">
        {projects
          .filter((item) => item !== p)
          .map((item) => (
            <a key={item.slug} className="more" href={projectPath(item)}>
              {item.name}
              <ArrowUpRight />
            </a>
          ))}
      </div>
    </>
  );
}

function ServicePage({ s }: { s: Service }) {
  const [project, ...others] = projectsOf(s);
  const photo = servicePhoto(s);
  const frame = photo && (
    <div className="frame">
      <Photo photo={photo} />
    </div>
  );
  const sample = project ? (
    <a className="sample" href={projectPath(project)}>
      {frame}
      <span className="more">
        {project.name}
        <ArrowUpRight />
      </span>
    </a>
  ) : (
    <div className="sample">{frame}</div>
  );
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
          {!photo ? (
            <div className="diagram">
              <Icon name={s.icon} strokeWidth={1} aria-hidden="true" />
            </div>
          ) : others.length === 0 ? (
            sample
          ) : (
            <div>
              {sample}
              <div className="samples">
                {others.map((p) => (
                  <a key={p.slug} className="more" href={projectPath(p)}>
                    {p.name}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="wrap section">
        <p className="eyebrow">Com treballem</p>
        <ol className="steps">
          {s.steps.map(({ title, text }) => (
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
          <p className="eyebrow">{home.projectsEyebrow}</p>
          <h1>Projectes</h1>
          <p className="lead">Tipus de projecte que fem, amb fotografies d’instal·lacions fetes per PVD.</p>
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
