# Jalal Rifaat – Portfolio

Personal portfolio of **Jalal Rifaat**, experienced full-stack developer (Java / Spring Boot / Angular) based in Casablanca, Morocco.

**Live site:** https://rifaatjalal.github.io/

## Features

- Single-page site: About, Skills, Experience, Projects, Education, Contact
- English / French language switch, remembered between visits
- Light and dark theme, following the system setting
- Responsive layout with a burger menu on small screens
- Contact form that sends email through [Web3Forms](https://web3forms.com)

## Tech stack

React · Vite · plain CSS · GitHub Actions · GitHub Pages

## Run locally

```bash
npm install
npm run dev      # start the dev server on http://localhost:5173
npm run build    # production build in dist/
npm run lint     # ESLint
```

## Project structure

```
src/
  content.js        all site text, in English and French
  config.js         Web3Forms public access key
  App.jsx           language state and page layout
  components/       one component + CSS file per section
public/
  cv/               downloadable CVs (EN / FR)
```
