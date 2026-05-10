<template>
  <section id="about" class="py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <!-- Texte -->
        <div>
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">01. À PROPOS</p>
          <div class="accent-line w-16 mb-8" />

          <h2 class="font-display text-4xl font-bold text-slate-100 mb-6 leading-tight">
            Qui suis-je<span class="text-accent-cyan">?</span>
          </h2>

          <div class="space-y-4 text-slate-400 leading-relaxed">
            <p>
              Je suis <span class="text-slate-200 font-medium">Alexis Poncey</span>, étudiant en
              2ème année de BUT Informatique à l'IUT d'Amiens (UPJV). Passionné par la création
              d'applications web, j'aime autant travailler sur le back-end que sur le design
              d'interfaces.
            </p>
            <p>
              Durant mon stage de 8 semaines, j'ai co-développé
              <span class="text-accent-cyan font-medium">Stud'Loc</span>, une plateforme full-stack
              de location de logements étudiants — de la conception de la base de données jusqu'au
              déploiement en production.
            </p>
            <p>
              En dehors du code, je reste curieux de tout ce qui touche aux nouvelles technologies,
              à l'open source et aux bonnes pratiques de développement.
            </p>
          </div>

          <!-- Infos en liste -->
          <ul class="mt-8 grid grid-cols-2 gap-3">
            <li v-for="info in infos" :key="info.label" class="flex items-start gap-2 font-mono text-xs text-slate-400">
              <span class="text-accent-cyan mt-0.5">▸</span>
              <span><span class="text-slate-300">{{ info.label }}:</span> {{ info.value }}</span>
            </li>
          </ul>

          <!-- Bouton CV -->
          <a
            href="/cv-alexis-poncey.pdf"
            target="_blank"
            class="inline-flex items-center gap-3 mt-10 px-6 py-3 border border-accent-cyan/40 text-accent-cyan font-mono text-sm rounded-sm hover:bg-accent-cyan/10 transition-all duration-200 glow-border"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Télécharger mon CV
          </a>
        </div>

        <!-- Card visuelle -->
        <div class="flex justify-center lg:justify-end">
          <div class="relative w-72 h-72">
            <!-- Fond décoratif décalé -->
            <div class="absolute inset-0 translate-x-4 translate-y-4 border border-accent-cyan/30 rounded-sm" />

            <!-- Photo placeholder -->
            <div class="relative w-full h-full bg-bg-card border border-border-dim rounded-sm overflow-hidden glow-border">
              <!-- Remplacer par une vraie photo : <img src="/photo.jpg" alt="Alexis Poncey" class="w-full h-full object-cover" /> -->
              <div class="w-full h-full flex flex-col items-center justify-center gap-3 text-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p class="font-mono text-xs tracking-widest">PHOTO.JPG</p>
              </div>

              <!-- Overlay avec pseudo-terminal -->
              <div class="absolute bottom-0 left-0 right-0 bg-bg-primary/90 px-4 py-3 border-t border-border-dim">
                <p class="font-mono text-xs text-accent-cyan">
                  <span class="text-slate-500">~$</span> whoami
                </p>
                <p class="font-mono text-xs text-slate-300 mt-1">alexis_poncey</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const infos = [
  { label: 'Formation', value: 'BUT Informatique' },
  { label: 'École', value: 'IUT d\'Amiens' },
  { label: 'Localisation', value: 'Amiens, France' },
  { label: 'Disponible', value: 'Alternance 2025' },
]
</script>
