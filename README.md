# Natuurlijk

> Doe iets kleins, maak verschil.

Biodiversiteits-helper app: ontvang tips, bouw een actielijst, verdien badges en ontvang gratis inheemse zaden.

## Draaien

```bash
cd natuurlijk
npm install
npm run dev
```

Open http://localhost:5173 in je browser.

## Bouwen

```bash
npm run build
```

Output staat in `dist/`.

## localStorage resetten

Open de browser console en voer uit:

```js
localStorage.clear()
```

Of gebruik de "Alles resetten" knop in Instellingen.

## Structuur

```
src/
  data/tips.ts         - 35 biodiversiteitstips
  pages/               - Alle pagina's (Home, Tips, Actielijst, Badges, Beloningen, Instellingen, StijlPanel)
  components/          - Herbruikbare UI-componenten
  utils/badges.ts      - Badge-logica (pure functies)
  utils/season.ts      - Seizoen-helpers
  storage/localStorage.ts - Alle persistentie
  theme/theme.ts       - Thema-systeem met CSS variabelen
```
