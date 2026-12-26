import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { projectPath, projects, type Project } from './content';

export function Photo({ p, hero = false, card = false }: { p: Project; hero?: boolean; card?: boolean }) {
  const src = '/media/' + p.id;
  return (
    <img
      alt={p.alt}
      src={src + '-1600.webp'}
      loading={card ? 'lazy' : 'eager'}
      srcSet={
        src +
        '-640.webp 640w, ' +
        src +
        '-1600.webp ' +
        [0, 1280, 1200, 1600, 665, 1600, 1090, 1112][p.id] +
        'w'
      }
      sizes={
        card
          ? '(min-width: 900px) 32vw, (min-width: 640px) 50vw, 100vw'
          : hero
            ? '100vw'
            : '(min-width: 900px) 60vw, 100vw'
      }
    />
  );
}

const slides = [projects[2], projects[3], projects[0]];
export function Hero() {
  const [index, setIndex] = useState(0);
  const p = slides[index];
  const move = (offset: number) => setIndex((i) => (i + offset + slides.length) % slides.length);
  return (
    <section className="hero" aria-label="Presentació de PVD Enginyeria">
      <div className="hero-photo">
        <Photo p={p} hero />
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            Enginyeria energètica <span>·</span> Ripoll
          </p>
          <h1>
            Enginyeria i instal·lacions
            <br className="wide" /> per a un futur energètic
            <br className="wide" /> <em>més eficient.</em>
          </h1>
          <p className="intro">
            Fotovoltaica, aerotèrmia i emmagatzematge.
            <br className="wide" /> Dissenyem, executem i legalitzem el teu projecte.
          </p>
          <div className="actions">
            <a className="btn cyan" href="/contacte/">
              Demana pressupost <ArrowUpRight />
            </a>
            <a className="btn ghost" href="/projectes/">
              Veure projectes <ArrowRight />
            </a>
          </div>
        </div>
        <div className="slide-row">
          <div className="controls">
            <button onClick={() => move(-1)} aria-label="Fotografia anterior">
              <ArrowLeft />
            </button>
            <button onClick={() => move(1)} aria-label="Fotografia següent">
              <ArrowRight />
            </button>
            <span className="counter">
              0{index + 1}{' '}
              <span className="track">
                <span style={{ width: ((index + 1) * 100) / slides.length + '%' }} />
              </span>{' '}
              0{slides.length}
            </span>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <a href={projectPath(p)} className="caption">
              <MapPin />
              <span>
                {p.name} · {p.town}
              </span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState('Tots');
  const Heading = featured ? 'h3' : 'h2';
  const categories = ['Tots', ...new Set(projects.map((p) => p.category))];
  const items = featured
    ? projects.slice(0, 3)
    : projects.filter((p) => filter === 'Tots' || p.category === filter);
  return (
    <>
      {!featured && (
        <div className="filters" role="group" aria-label="Tipus de projecte">
          {categories.map((c) => (
            <button key={c} aria-pressed={c === filter} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="projects" aria-live="polite">
        {items.map((p) => (
          <a href={projectPath(p)} key={p.id} className="project">
            <div className="frame">
              <Photo p={p} card />
            </div>
            <div className="meta">
              {p.category}
              <span>{p.power}</span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <Heading>{p.name}</Heading>
              <ArrowUpRight />
            </div>
            <p>
              {p.town} · {p.region}
            </p>
          </a>
        ))}
      </div>
    </>
  );
}
