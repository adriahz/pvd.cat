# PVD Enginyeria · pvd.cat

Web en català amb React, TypeScript, Vite i Tailwind. La compilació genera HTML per a cada pàgina. El lloc funciona a GitHub Pages sense base de dades ni servidor d’aplicacions.

## Revisió local

Amb Node.js 20 o posterior, executa des de l’arrel del projecte

```sh
npm ci
npm test
npm run preview
```

Per editar amb recàrrega automàtica, utilitza `npm run dev`. Per comprovar els fitxers HTML finals, utilitza `npm run preview` després de la compilació.

## Contingut

Tot el que es pot editar és a `content/*.json`, separat dels components visuals. Normalment no s’edita a mà: ho escriu la secció «Web PVD» de GestióFV.

- `general.json` té el contacte, el logotip, les xarxes socials, els textos generals, l’avís legal, la privacitat i les metadades.
- `portada.json` té el titular i les fotografies del carrusel.
- `serveis.json` i `projectes.json` tenen les fitxes, en l’ordre en què es mostren.
- `public/media` té les fotografies en WebP. Cada fotografia porta la llista de versions amb la seva amplada real i, si cal, el punt focal per a ordinador i per a mòbil.

`scripts/validate.mjs` comprova el contingut abans de compilar. La llista de camps és tancada: un camp desconegut, una referència trencada, una fotografia amb metadades o un text que sembli una dada personal aturen la compilació.

Els tipus són a `src/content.ts`, les rutes i les metadades a `src/pages.ts` i `src/render.tsx`. `scripts/generate.mjs` prepara les pàgines estàtiques, el mapa del web i `versio.json`, que identifica el contingut publicat. `scripts/check.mjs` comprova els enllaços interns i el contingut generat.

## Publicació

El flux existent de GitHub Actions desplega el contingut de `dist` quan es modifica `main` o s’executa el flux manualment. Cap altra branca no es desplega. El domini prové de `public/CNAME`.
