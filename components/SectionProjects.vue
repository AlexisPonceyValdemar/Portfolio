<template>
  <section id="projects" class="py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade">

        <!-- Header -->
        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">03. PROJETS</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100">
            Ce que j'ai construit<span class="text-accent-cyan">.</span>
          </h2>
        </div>

        <!-- Projet featured (Stud'Loc) -->
        <div class="mb-8 relative group">
          <div class="grid lg:grid-cols-2 gap-0 bg-bg-card border border-border-dim rounded-sm overflow-hidden glow-border transition-all duration-300">

            <!-- Image/preview -->
            <div class="relative h-64 lg:h-auto min-h-[260px] bg-bg-secondary flex items-center justify-center overflow-hidden">
              <div
                class="absolute inset-0 opacity-20"
                style="background: repeating-linear-gradient(0deg, transparent, transparent 29px, rgba(0,217,255,0.08) 30px), repeating-linear-gradient(90deg, transparent, transparent 29px, rgba(0,217,255,0.08) 30px);"
              />
              <div class="relative text-center px-8">
                <div class="font-mono text-6xl text-accent-cyan/20 font-bold mb-2">SL</div>
                <p class="font-display text-xl text-slate-300 font-semibold">Stud'Loc</p>
                <p class="font-mono text-xs text-slate-500 mt-1">APERÇU À VENIR</p>
              </div>
              <div class="absolute top-4 right-4 px-2 py-1 bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm">
                <p class="font-mono text-xs text-accent-cyan">✦ FEATURED</p>
              </div>
            </div>

            <!-- Description -->
            <div class="p-8 flex flex-col justify-between">
              <div>
                <p class="font-mono text-accent-cyan text-xs tracking-widest mb-3">PROJET DE STAGE — 2024</p>
                <h3 class="font-display text-2xl font-bold text-slate-100 mb-4">Stud'Loc</h3>
                <p class="text-slate-400 leading-relaxed mb-6">
                  Plateforme full-stack de location de logements étudiants, développée en binôme
                  lors d'un stage de 8 semaines. Gestion des annonces, des demandes de location,
                  authentification sécurisée et interface responsive.
                </p>

                <div class="flex flex-wrap gap-2 mb-6">
                  <span v-for="tag in studlocTags" :key="tag" class="px-2 py-1 font-mono text-xs text-accent-cyan/80 bg-accent-cyan/5 border border-accent-cyan/20 rounded-sm">
                    {{ tag }}
                  </span>
                </div>
              </div>

              <div class="flex gap-4">
                <a
                  href="https://github.com/AlexisPonceyValdemar/Site-Location-Stage"
                  target="_blank"
                  class="inline-flex items-center gap-2 font-mono text-sm text-slate-400 hover:text-accent-cyan transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Autres projets en grille -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="project in projects"
            :key="project.title"
            class="bg-bg-card border border-border-dim rounded-sm p-6 flex flex-col justify-between glow-border transition-all duration-300 group"
          >
            <div>
              <div class="flex items-start justify-between mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-accent-cyan/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <div class="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a v-if="project.github" :href="project.github" target="_blank" class="text-slate-500 hover:text-accent-cyan transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>

              <h3 class="font-display font-semibold text-slate-100 mb-2">{{ project.title }}</h3>
              <p class="text-slate-500 text-sm leading-relaxed mb-4">{{ project.description }}</p>
            </div>

            <div class="flex flex-wrap gap-2 mt-2">
              <span v-for="tag in project.tags" :key="tag" class="font-mono text-xs text-slate-500">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const studlocTags = ['Node.js', 'Express', 'MySQL', 'Vue.js', 'Nginx', 'PM2', 'OVHCloud']

const projects = [
  {
    title: 'SushiShop',
    description: 'E-commerce de restaurant sushi en PHP MVC. Intégration de la passerelle de paiement Up2Pay (Crédit Agricole) avec signature HMAC-SHA512 et webhook IPN.',
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'Up2Pay'],
    github: null,
  },
  {
    title: 'Gestion de Production',
    description: 'Modélisation d\'une base de données Merise (MCD) pour un système de gestion industrielle. 13 entités, 4 associations-entités, export SQL complet.',
    tags: ['Merise', 'SQL', 'Looping', 'MySQL'],
    github: null,
  },
  {
    title: 'Projet à venir',
    description: 'Un nouveau projet est en cours de développement. Restez connecté !',
    tags: ['soon™'],
    github: null,
  },
]
</script>
