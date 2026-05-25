export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Alexis Poncey Valdemar — Développeur Full-Stack',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: "Portfolio d'Alexis Poncey Valdemar — étudiant en BUT Informatique, développeur full-stack." },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap' },
      ],
      script: [
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js', defer: true },
      ],
    },
  },
  compatibilityDate: '2024-11-01',
})
