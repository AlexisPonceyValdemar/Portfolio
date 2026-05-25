<template>
  <section id="experience" class="py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade">

        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">EXPÉRIENCE</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100">
            Mon parcours<span class="text-accent-cyan">.</span>
          </h2>
        </div>

        <div class="relative">
          <div class="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border-dim" />

          <div class="space-y-10">
            <div v-for="(item, index) in timeline" :key="index" class="relative pl-14 md:pl-20">

              <div
                class="absolute left-0 md:left-2 top-1 w-8 h-8 rounded-sm flex items-center justify-center text-sm"
                :class="item.type === 'work' ? 'bg-accent-cyan/10 border border-accent-cyan/40' : 'bg-accent-purple/10 border border-purple-500/40'"
              >
                {{ item.type === 'work' ? '💼' : '🎓' }}
              </div>

              <div class="bg-bg-card border border-border-dim rounded-sm p-6 glow-border">
                <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 class="font-display font-semibold text-slate-100 text-lg">{{ item.title }}</h3>
                    <p class="font-medium text-accent-cyan mt-0.5">{{ item.company }}</p>
                  </div>
                  <span class="font-mono text-xs text-slate-500 bg-bg-secondary px-3 py-1 rounded-sm border border-border-dim whitespace-nowrap">
                    {{ item.date }}
                  </span>
                </div>

                <p v-if="item.location" class="font-mono text-xs text-slate-600 mb-4">{{ item.location }}</p>
                <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ item.description }}</p>

                <ul v-if="item.highlights?.length" class="space-y-2">
                  <li v-for="point in item.highlights" :key="point" class="flex items-start gap-2 text-sm text-slate-400">
                    <span class="text-accent-cyan mt-0.5 shrink-0">▸</span> {{ point }}
                  </li>
                </ul>

                <div v-if="item.tags" class="flex flex-wrap gap-2 mt-5">
                  <span v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const timeline = [
  {
    type: 'work',
    title: 'Développeur Full-Stack (Stage)',
    company: 'Stud\'Loc — Auto-entreprise',
    date: 'Avril – Juin 2024',
    location: 'Amiens, France',
    description: 'Co-développement d\'une plateforme de location de logements étudiants en binôme avec Millan Le Dû, supervisé par Mme BIELAWSKI Chantal.',
    highlights: [
      'Modélisation BDD et développement back-end (Node.js, Prisma, MySQL)',
      'Développement front-end avec Vue.js, Nuxt 3 et Tailwind CSS',
      'Messagerie par polling entre propriétaires et étudiants',
      'Déploiement VPS OVHCloud : Nginx, PM2, SSL, DNS Cloudflare',
      'Stockage sécurisé des documents (Cloudflare R2, URLs pré-signées)',
    ],
    tags: ['Nuxt 3', 'Vue.js', 'TypeScript', 'Prisma', 'MySQL', 'Nginx', 'OVHCloud'],
  },
  {
    type: 'school',
    title: 'BUT Informatique — 2ème année',
    company: 'IUT d\'Amiens — UPJV',
    date: '2023 – 2025',
    location: 'Amiens, France',
    description: 'Formation universitaire technologique couvrant le développement logiciel, les bases de données, les réseaux, la gestion de projet et le droit du numérique.',
    highlights: [
      'Développement web full-stack (PHP, Node.js, Vue.js)',
      'Bases de données relationnelles et modélisation Merise',
      'Algorithmique, structures de données et POO (Java)',
      'Gestion de projet Agile / Scrum',
    ],
    tags: ['PHP', 'SQL', 'Java', 'Réseaux', 'Agile'],
  },
  {
    type: 'school',
    title: 'Baccalauréat Général',
    company: 'Lycée',
    date: '2023',
    location: 'France',
    description: 'Baccalauréat obtenu avec les spécialités Mathématiques et NSI (Numérique et Sciences Informatiques).',
    highlights: [],
    tags: ['Mathématiques', 'NSI'],
  },
]
</script>
