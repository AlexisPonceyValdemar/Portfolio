<template>
  <section id="skills" class="py-28 px-6 bg-bg-secondary/40">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade">

        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">COMPÉTENCES</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100">
            Ma stack<span class="text-accent-cyan">.</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="category in categories"
            :key="category.title"
            class="bg-bg-card border border-border-dim rounded-sm p-6 glow-border"
          >
            <div class="flex items-center gap-3 mb-6">
              <div class="w-9 h-9 flex items-center justify-center border border-accent-cyan/30 rounded-sm bg-accent-cyan/5">
                <span class="text-accent-cyan text-base">{{ category.icon }}</span>
              </div>
              <h3 class="font-display font-semibold text-slate-200">{{ category.title }}</h3>
            </div>

            <ul class="space-y-4">
              <li v-for="skill in category.skills" :key="skill.name">
                <div class="flex justify-between mb-1.5">
                  <span class="font-mono text-xs text-slate-300">{{ skill.name }}</span>
                  <span class="font-mono text-xs text-accent-cyan">{{ skill.level }}%</span>
                </div>
                <div class="h-0.5 bg-bg-secondary rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full"
                    :style="{ width: `${skill.level}%`, background: 'linear-gradient(90deg, #00d9ff, #7c3aed)' }"
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10">
          <p class="font-mono text-xs text-slate-600 tracking-widest mb-5">OUTILS & ENVIRONNEMENT</p>
          <div class="flex flex-wrap gap-3">
            <span
              v-for="tool in tools"
              :key="tool"
              class="tag hover:border-accent-cyan/50 hover:text-accent-cyan transition-all duration-200 cursor-default"
            >
              {{ tool }}
            </span>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const categories = [
  {
    icon: '⟨/⟩',
    title: 'Front-end',
    skills: [
      { name: 'HTML / CSS',    level: 90 },
      { name: 'JavaScript',    level: 82 },
      { name: 'Vue.js / Nuxt', level: 75 },
      { name: 'Tailwind CSS',  level: 85 },
    ],
  },
  {
    icon: '⚙',
    title: 'Back-end',
    skills: [
      { name: 'Node.js / Express',    level: 78 },
      { name: 'PHP',                  level: 80 },
      { name: 'REST API',             level: 75 },
      { name: 'Auth JWT / Sessions',  level: 65 },
    ],
  },
  {
    icon: '🗄',
    title: 'Base de données',
    skills: [
      { name: 'MySQL',               level: 82 },
      { name: 'Modélisation Merise', level: 76 },
      { name: 'SQL avancé',          level: 84 },
      { name: 'Prisma ORM',          level: 65 },
    ],
  },
]

const tools = [
  'Git', 'GitHub', 'VS Code', 'Linux / WSL', 'Docker (notions)',
  'Figma', 'Nginx', 'PM2', 'OVHCloud', 'Postman', 'phpMyAdmin',
]
</script>
