# Portfolio — Ethan Wiss

Site statique (Astro) publié sur GitHub Pages : https://ethan-wiss.github.io/

## Développement

```
npm install
npm run dev      # http://localhost:4321/
npm run build    # génère dist/
```

## Modifier le contenu

Tout le texte (parcours, projets, compétences, liens) est dans `src/data/content.ts`.

## Déploiement

- `ci.yml` : build sur chaque pull request vers `main` et chaque push sur `dev`.
- `deploy.yml` : build et publication sur GitHub Pages à chaque push sur `main`.
