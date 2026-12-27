import { Fragment, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, X } from 'lucide-react';
import { findProject, largest, portada, projectPath, projects, type Photo as PhotoData } from './content';
import { Photo } from './Photo';

/** Línies d’un text de la portada: el salt només es veu en pantalles amples. */
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              <br className="wide" />{' '}
            </>
          )}
          {highlight(line)}
        </Fragment>
      ))}
    </>
  );
}
/** El fragment entre asteriscs va amb el color de la marca. */
function highlight(line: string): ReactNode {
  return line.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
const two = (n: number) => String(n).padStart(2, '0');

const slides = portada.slides;
export function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const p = findProject(slide.project);
  const text = slide.text || [p?.name, slide.photo.place].filter(Boolean).join(' · ');
  const move = (offset: number) => setIndex((i) => (i + offset + slides.length) % slides.length);
  const [main, ...others] = portada.buttons;
  return (
    <section className="hero" aria-label="Presentació de PVD Enginyeria">
      <div className="hero-photo">
        <Photo photo={slide.photo} hero />
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            {portada.eyebrow.split(' · ').map((part, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <>
                    {' '}
                    <span>·</span>{' '}
                  </>
                )}
                {part}
              </Fragment>
            ))}
          </p>
          <h1>
            <Lines text={portada.title} />
          </h1>
          <p className="intro">
            <Lines text={portada.intro} />
          </p>
          <div className="actions">
            {main && (
              <a className="btn cyan" href={main.href}>
                {main.text} <ArrowUpRight />
              </a>
            )}
            {others.map((b) => (
              <a key={b.href + b.text} className="btn ghost" href={b.href}>
                {b.text} <ArrowRight />
              </a>
            ))}
          </div>
        </div>
        <div className="slide-row">
          <div className="controls">
            {slides.length > 1 && (
              <>
                <button onClick={() => move(-1)} aria-label="Fotografia anterior">
                  <ArrowLeft />
                </button>
                <button onClick={() => move(1)} aria-label="Fotografia següent">
                  <ArrowRight />
                </button>
                <span className="counter">
                  {two(index + 1)}{' '}
                  <span className="track">
                    <span style={{ width: ((index + 1) * 100) / slides.length + '%' }} />
                  </span>{' '}
                  {two(slides.length)}
                </span>
              </>
            )}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {p ? (
              <a href={projectPath(p)} className="caption">
                <MapPin />
                <span>{text}</span>
                <ArrowUpRight />
              </a>
            ) : (
              text && (
                <span className="caption">
                  <span>{text}</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  const Heading = featured ? 'h3' : 'h2';
  const chosen = projects.filter((p) => p.featured);
  const items = !featured ? projects : chosen.length ? chosen : projects.slice(0, 3);
  return (
    <div className="projects">
      {items.map((p) => (
        <a href={projectPath(p)} key={p.slug} className="project">
          <div className="frame">
            <Photo photo={p.photo} card />
          </div>
          <div className="project-name">
            <Heading>{p.name}</Heading>
            <ArrowUpRight />
          </div>
          <p>{p.text}</p>
        </a>
      ))}
    </div>
  );
}

export function Place({ photo }: { photo: PhotoData }) {
  if (!photo.place) return null;
  return (
    <span className="place">
      <MapPin size={15} />
      {photo.place}
    </span>
  );
}

/** Fotografies d’instal·lacions fetes, amb el lloc al peu. Sense JavaScript, cada una obre la imatge gran. */
export function Gallery({ photos }: { photos: PhotoData[] }) {
  const [open, setOpen] = useState<PhotoData | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="gallery">
        {photos.map((photo) => (
          <a
            key={largest(photo)}
            href={largest(photo)}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || !dialog.current?.showModal) return;
              e.preventDefault();
              setOpen(photo);
              dialog.current.showModal();
            }}
          >
            <div className="frame">
              <Photo photo={photo} card />
            </div>
            <Place photo={photo} />
          </a>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Fotografia ampliada"
        onClick={() => dialog.current?.close()}
        onClose={() => setOpen(null)}
      >
        <button aria-label="Tanca la fotografia">
          <X />
        </button>
        {open && (
          <>
            <img src={largest(open)} alt={open.alt} />
            <Place photo={open} />
          </>
        )}
      </dialog>
    </>
  );
}
