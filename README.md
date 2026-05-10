# 🚀 Portfolio — Alexis Poncey

Portfolio personnel développé avec **Nuxt 3** et **Tailwind CSS**.
Design dark/tech avec animations CSS et mise en page responsive.

## ✨ Stack technique

- [Nuxt 3](https://nuxt.com) — framework Vue.js
- [Tailwind CSS](https://tailwindcss.com) — styling utilitaire
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) + [Syne](https://fonts.google.com/specimen/Syne) — typographie

## 📦 Installation

```bash
# Cloner le repo
git clone https://github.com/<ton-username>/portfolio.git
cd portfolio

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## 🏗️ Build de production

```bash
npm run build
npm run preview
```

## 🎨 Personnalisation

- **Contenu** → modifier les données directement dans chaque composant `components/Section*.vue`
- **Couleurs** → `tailwind.config.js` (palette `accent`, `bg`, `border`)
- **Styles globaux** → `assets/css/main.css`
- **Métadonnées** → `nuxt.config.ts` (title, description)
- **Photo** → décommenter la balise `<img>` dans `SectionAbout.vue` et placer ta photo dans `public/`
- **Email** → remplacer `alexis.poncey@example.com` dans `SectionContact.vue` et `AppNav.vue`

## 📁 Structure

```
├── assets/css/main.css       # Styles globaux, grid background, animations
├── components/
│   ├── AppNav.vue            # Navigation sticky
│   ├── SectionHero.vue       # Page d'accueil
│   ├── SectionAbout.vue      # À propos
│   ├── SectionSkills.vue     # Compétences
│   ├── SectionProjects.vue   # Projets
│   ├── SectionExperience.vue # Parcours
│   └── SectionContact.vue    # Contact + footer
├── pages/index.vue           # Page principale
├── nuxt.config.ts            # Configuration Nuxt
└── tailwind.config.js        # Configuration Tailwind
```

## 🌐 Déploiement

### GitHub Pages (statique)
```bash
npm run generate
# Le dossier dist/ est prêt à être déployé
```

### VPS (Node.js + PM2)
```bash
npm run build
pm2 start .output/server/index.mjs --name portfolio
```

---

Développé par **Alexis Poncey** — [GitHub](https://github.com/AlexisPonceyValdemar)
