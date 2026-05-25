<template>
  <section id="projects" class="py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade">

        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">PROJETS</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100">
            Ce que j'ai construit<span class="text-accent-cyan">.</span>
          </h2>
        </div>

        <!-- Stud'Loc featured -->
        <div class="mb-8">
          <div class="grid lg:grid-cols-2 gap-0 bg-bg-card border border-border-dim rounded-sm overflow-hidden glow-border">
            <div class="relative h-64 lg:h-auto min-h-[260px] bg-bg-secondary flex items-center justify-center overflow-hidden">
              <div
                class="absolute inset-0 opacity-20"
                style="background:repeating-linear-gradient(0deg,transparent,transparent 29px,rgba(0,217,255,0.07) 30px),repeating-linear-gradient(90deg,transparent,transparent 29px,rgba(0,217,255,0.07) 30px);"
              />
              <div class="relative text-center px-8">
                <div class="font-mono text-6xl text-accent-cyan/20 font-bold mb-2">SL</div>
                <p class="font-display text-xl text-slate-300 font-semibold">Stud'Loc</p>
              </div>

            </div>

            <div class="p-8 flex flex-col justify-between">
              <div>
                <p class="font-mono text-accent-cyan text-xs tracking-widest mb-3">PROJET DE STAGE — 2024</p>
                <h3 class="font-display text-2xl font-bold text-slate-100 mb-4">Stud'Loc</h3>
                <p class="text-slate-400 leading-relaxed mb-6">
                  Plateforme full-stack de location de logements étudiants, développée en binôme lors
                  d'un stage de 8 semaines. De la modélisation Merise au déploiement VPS en passant
                  par une messagerie temps réel.
                </p>
                <div class="flex flex-wrap gap-2 mb-4">
                  <span v-for="tag in studlocTags" :key="tag" class="tag">{{ tag }}</span>
                </div>
              </div>
              <a href="#studloc" class="inline-flex items-center gap-2 font-mono text-sm text-accent-cyan hover:underline">
                Lire le récit complet →
              </a>
            </div>
          </div>
        </div>

        <!-- Autres projets -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="project in projects"
            :key="project.title"
            class="bg-bg-card border border-border-dim rounded-sm p-6 flex flex-col justify-between glow-border group"
          >
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-accent-cyan/40 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <h3 class="font-display font-semibold text-slate-200 mb-2">{{ project.title }}</h3>
              <p class="text-slate-500 text-sm leading-relaxed mb-4">{{ project.description }}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="tag in project.tags" :key="tag" class="font-mono text-xs text-slate-600">{{ tag }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const studlocTags = ['Nuxt 3', 'Vue.js', 'TypeScript', 'Prisma', 'MySQL', 'OVHCloud']

const projects = [
  {
    title: 'SushiShop',
    description: 'E-commerce PHP MVC avec intégration de la passerelle Up2Pay (HMAC-SHA512, IPN webhook). Gestion complète du panier, commandes et paiements.',
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'Up2Pay'],
  },
  {
    title: 'Gestion de Production',
    description: 'Modélisation Merise d\'un système industriel : 13 entités, 4 associations-entités, dictionnaire de données, MCD/MPD et export SQL.',
    tags: ['Merise', 'SQL', 'Looping', 'MySQL'],
  },
  {
    title: 'SAE BD — Trafic Aérien',
    description: 'Conception d\'un système de gestion du trafic aérien : analyse du domaine, normalisation, MCD avec Looping, génération SQL.',
    tags: ['Merise', 'SQL', 'Looping', 'MySQL'],
  },
]
</script>
