<template>
  <section id="hero" class="relative min-h-screen flex items-center px-6 pt-20">
    <div class="max-w-6xl mx-auto w-full py-20 relative z-10">

      <p class="font-mono text-accent-cyan text-sm tracking-[0.22em] mb-5 animate-fade-up opacity-0" style="animation-delay:.1s;animation-fill-mode:forwards;">
        Bonjour, je m'appelle
      </p>

      <h1 class="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-slate-100 leading-none mb-3 animate-fade-up opacity-0" style="animation-delay:.25s;animation-fill-mode:forwards;">
        Alexis Poncey Valdemar.
      </h1>

      <h2 class="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-none mb-8 animate-fade-up opacity-0" style="animation-delay:.4s;animation-fill-mode:forwards;">
        <span class="text-slate-500">Je construis des</span><br />
        <span class="accent-gradient">{{ currentTitle }}</span><span class="text-accent-cyan animate-blink">_</span>
      </h2>

      <p class="max-w-xl text-slate-400 text-lg leading-relaxed mb-4 animate-fade-up opacity-0" style="animation-delay:.55s;animation-fill-mode:forwards;">
        Étudiant en 2ème année de BUT Informatique à l'IUT d'Amiens. Développeur full-stack,
        coach de gymnastique et judoka — j'apporte la même rigueur sur le tatami et derrière l'écran.
      </p>

      <!-- Citation -->
      <blockquote class="border-l-2 border-accent-cyan/40 pl-4 mb-10 animate-fade-up opacity-0" style="animation-delay:.6s;animation-fill-mode:forwards;">
        <p class="font-mono text-sm text-slate-500 italic">
          "La discipline, c'est choisir entre ce que tu veux maintenant et ce que tu veux le plus."
        </p>
      </blockquote>

      <div class="flex flex-wrap gap-4 animate-fade-up opacity-0" style="animation-delay:.7s;animation-fill-mode:forwards;">
        <a href="#projects" class="inline-flex items-center gap-3 px-7 py-3.5 bg-accent-cyan text-bg-primary font-display font-semibold text-sm tracking-wider rounded-sm hover:bg-cyan-300 transition-colors duration-200">
          Voir mes projets
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
        <a href="#contact" class="inline-flex items-center gap-3 px-7 py-3.5 border border-border-bright text-slate-300 font-display font-semibold text-sm tracking-wider rounded-sm hover:border-accent-cyan hover:text-accent-cyan transition-all duration-200">
          Me contacter
        </a>
      </div>

      <!-- Stats -->
      <div class="flex flex-wrap gap-10 mt-20 pt-10 border-t border-border-dim animate-fade-up opacity-0" style="animation-delay:.85s;animation-fill-mode:forwards;">
        <div v-for="stat in stats" :key="stat.label">
          <p class="font-display text-3xl font-bold text-accent-cyan">{{ stat.value }}</p>
          <p class="font-mono text-xs text-slate-500 mt-1 tracking-wider">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
      <p class="font-mono text-xs text-slate-500 tracking-widest">scroll</p>
      <div class="w-px h-12 bg-gradient-to-b from-accent-cyan to-transparent" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const titles = ['apps web.', 'expériences.', 'solutions.']
const currentTitleIndex = ref(0)
const currentTitle      = ref(titles[0])

onMounted(() => {
  setInterval(() => {
    currentTitleIndex.value = (currentTitleIndex.value + 1) % titles.length
    currentTitle.value = titles[currentTitleIndex.value]
  }, 2800)
})

const stats = [
  { value: '2+',  label: "ANS D'EXPÉRIENCE" },
  { value: '5+',  label: 'PROJETS RÉALISÉS' },
  { value: 'BUT', label: 'INFORMATIQUE' },
]
</script>
