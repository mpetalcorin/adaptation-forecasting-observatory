# Adaptation Forecasting Observatory

A comprehensive React/Vite application for designing, simulating, analysing and communicating a gigascale experimental adaptation programme in *Caenorhabditis remanei*.

## Features

- Programme overview and infographic
- Eight founder-population designs
- Eight selective environments
- Interactive adaptation simulator
- Relative fitness, survival, reproduction, diversity and extinction trajectories
- CASP-style blind forecasting challenge
- Model leaderboard with MAE and RMSE
- Replication-power and learning-curve modules
- DOI-linked peer-reviewed evidence panel
- JSON export of simulated trajectories
- Responsive layout for desktop and mobile

## Scientific note

All interactive results are synthetic. Literature-informed parameters support scenario design, but generated trajectories are not empirical findings.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel
vercel --prod
```

## Recommended repository name

`adaptation-forecasting-observatory`

