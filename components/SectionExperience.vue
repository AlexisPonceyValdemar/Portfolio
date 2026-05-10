<template>
  <section id="experience" class="py-28 px-6 bg-bg-secondary/30">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade">

        <!-- Header -->
        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">04. EXPÉRIENCE</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100">
            Mon parcours<span class="text-accent-cyan">.</span>
          </h2>
        </div>

        <!-- Timeline -->
        <div class="relative">
          <!-- Ligne verticale -->
          <div class="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border-dim" />

          <div class="space-y-10">
            <div
              v-for="(item, index) in timeline"
              :key="index"
              class="relative pl-14 md:pl-20"
            >
              <!-- Point sur la timeline -->
              <div
                class="absolute left-0 md:left-2 top-1 w-8 h-8 rounded-sm flex items-center justify-center"
                :class="item.type === 'work' ? 'bg-accent-cyan/10 border border-accent-cyan/40' : 'bg-accent-purple/10 border border-purple-500/40'"
              >
                <span class="text-sm">{{ item.type === 'work' ? '💼' : '🎓' }}</span>
              </div>

              <!-- Carte -->
              <div class="bg-bg-card border border-border-dim rounded-sm p-6 glow-border transition-all duration-300">
                <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 class="font-display font-semibold text-slate-100 text-lg">{{ item.title }}</h3>
                    <p class="font-medium text-accent-cyan mt-0.5">{{ item.company }}</p>
                  </div>
                  <span class="font-mono text-xs text-slate-500 bg-bg-secondary px-3 py-1 rounded-sm border border-border-dim whitespace-nowrap">
                    {{ item.date }}
                  </span>
                </div>

                <p v-if="item.location" class="font-mono text-xs text-slate-500 mb-4">
                  📍 {{ item.location }}
                </p>

                <p class="text-slate-400 text-sm leading-relaxed mb-4">{{ item.description }}</p>

                <!-- Points clés -->
                <ul v-if="item.highlights" class="space-y-2">
                  <li
                    v-for="point in item.highlights"
                    :key="point"
                    class="flex items-start gap-2 text-sm text-slate-400"
                  >
                    <span class="text-accent-cyan mt-0.5 shrink-0">▸</span>
                    {{ point }}
                  </li>
                </ul>

                <!-- Tags -->
                <div v-if="item.tags" class="flex flex-wrap gap-2 mt-5">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="px-2 py-1 font-mono text-xs text-accent-cyan/70 bg-accent-cyan/5 border border-accent-cyan/15 rounded-sm"
                  >
                    {{ tag }}
                  </span>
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
    company: 'Auto-entreprise locale',
    date: 'Avril – Juin 2024',
    location: 'Amiens, France',
    description:
      'Développement en binôme (avec Millan Le Dû) d\'une plateforme complète de location de logements étudiants, de la conception à la mise en production.',
    highlights: [
      'Conception de la base de données MySQL avec modélisation Merise',
      'Développement de l\'API REST back-end avec Node.js & Express',
      'Intégration front-end avec Vue.js et Tailwind CSS',
      'Déploiement sur VPS OVHCloud avec Nginx, PM2 et Let\'s Encrypt',
      'Implémentation de l\'authentification JWT et gestion des rôles',
    ],
    tags: ['Node.js', 'Vue.js', 'MySQL', 'Nginx', 'PM2', 'OVHCloud'],
  },
  {
    type: 'school',
    title: 'BUT Informatique — 2ème année',
    company: 'IUT d\'Amiens — UPJV',
    date: '2023 – 2025',
    location: 'Amiens, France',
    description:
      'Formation universitaire technologique en informatique, couvrant le développement logiciel, les bases de données, les réseaux, la gestion de projet et le droit du numérique.',
    highlights: [
      'Développement web full-stack (PHP, Node.js, Vue.js)',
      'Bases de données relationnelles et modélisation',
      'Algorithmique, structures de données et POO',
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
