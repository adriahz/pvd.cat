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

- A `src/content.ts` hi ha el contacte, els serveis i les fitxes dels projectes. Cada projecte té un identificador de foto, un nom de ruta i una referència al servei.
- A `src/Projects.tsx` hi ha la selecció de portada i les amplades reals de les fotografies. A `public/media` hi ha les versions WebP petita i gran. Abans d’afegir una fotografia, verifica el permís de publicació i elimina metadades i dades identificatives.
- A `src/Legal.tsx` hi ha l’avís legal i la política de privacitat. Cal revisar-los quan canviïn els proveïdors, el tractament de consultes o les dades del titular.
- A `src/pages.ts` i `src/render.tsx` hi ha les rutes i les metadades. `scripts/generate.mjs` prepara les pàgines estàtiques i el mapa del web. `scripts/check.mjs` comprova els enllaços interns i el contingut generat.

## Publicació

El flux existent de GitHub Actions desplega el contingut de `dist` quan es modifica `main` o s’executa el flux manualment. Per preparar canvis sense publicar, treballa en una branca separada. El domini prové de `public/CNAME`.
