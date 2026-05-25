<template>
  <section id="about" class="py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="section-fade grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        <div>
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">À PROPOS</p>
          <div class="accent-line w-16 mb-8" />
          <h2 class="font-display text-4xl font-bold text-slate-100 mb-6 leading-tight">
            Qui suis-je<span class="text-accent-cyan">?</span>
          </h2>

          <div class="space-y-4 text-slate-400 leading-relaxed">
            <p>
              Je suis <span class="text-slate-200 font-medium">Alexis Poncey Valdemar</span>, étudiant en
              2ème année de BUT Informatique à l'IUT d'Amiens. Passionné par la création
              d'applications web, j'aime autant architecturer un back-end solide que soigner
              une interface qui donne envie de cliquer.
            </p>
            <p>
              Pendant 8 semaines, j'ai co-développé
              <span class="text-accent-cyan font-medium">Stud'Loc</span> — une vraie plateforme
              en production, de la base de données jusqu'au déploiement VPS. Une expérience qui
              m'a appris que le vrai apprentissage commence quand les choses cassent en prod.
            </p>
          </div>

          <!-- Qualités / faiblesse -->
          <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-bg-card border border-border-dim rounded-sm p-4 glow-border">
              <p class="font-mono text-xs text-accent-cyan tracking-widest mb-3">MES POINTS FORTS</p>
              <ul class="space-y-2">
                <li v-for="q in qualites" :key="q" class="flex items-start gap-2 text-sm text-slate-400">
                  <span class="text-accent-cyan mt-0.5 shrink-0">▸</span> {{ q }}
                </li>
              </ul>
            </div>
            <div class="bg-bg-card border border-border-dim rounded-sm p-4 glow-border">
              <p class="font-mono text-xs text-purple-400 tracking-widest mb-3">MON POINT D'AMÉLIORATION</p>
              <p class="text-sm text-slate-400 leading-relaxed">
                J'ai tendance à vouloir tout finir avant de montrer mon travail.
                J'apprends à livrer plus tôt, à itérer en continu plutôt que de viser
                la perfection du premier coup.
              </p>
            </div>
          </div>

          <!-- Passion -->
          <div class="mt-6 bg-bg-card border border-accent-cyan/20 rounded-sm p-4">
            <p class="font-mono text-xs text-accent-cyan tracking-widest mb-2">MA PASSION</p>
            <p class="text-sm text-slate-400 leading-relaxed">
              <span class="text-slate-200 font-medium">Coach de gymnastique</span> (7–17 ans) et
              <span class="text-slate-200 font-medium">judoka ceinture noire</span> — deux disciplines
              qui m'ont appris la rigueur, la pédagogie et à gérer la pression. Des qualités que
              je transpose naturellement dans mes projets.
            </p>
          </div>

          <ul class="mt-8 grid grid-cols-2 gap-3">
            <li v-for="info in infos" :key="info.label" class="flex items-start gap-2 font-mono text-xs text-slate-400">
              <span class="text-accent-cyan mt-0.5">▸</span>
              <span><span class="text-slate-300">{{ info.label }} :</span> {{ info.value }}</span>
            </li>
          </ul>

          <a href="/CV_Alexis_Poncey_Valdemar.pdf" target="_blank"
             class="inline-flex items-center gap-3 mt-10 px-6 py-3 border border-accent-cyan/40 text-accent-cyan font-mono text-sm rounded-sm hover:bg-accent-cyan/10 transition-all duration-200 glow-border">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Télécharger mon CV
          </a>
        </div>

        <!-- Avatar animé avec passions en orbite -->
        <div class="flex justify-center lg:justify-end">
          <div class="avatar-container">
            <!-- Orbiting ring -->
            <div class="orbit-ring" />

            <!-- Orbiting passion icons -->
            <div class="orbit orbit-1">
              <div class="orbit-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
                <span class="orbit-tooltip">Dev</span>
              </div>
            </div>
            <div class="orbit orbit-2">
              <div class="orbit-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
                </svg>
                <span class="orbit-tooltip">Judo</span>
              </div>
            </div>
            <div class="orbit orbit-3">
              <div class="orbit-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                <span class="orbit-tooltip">Coach</span>
              </div>
            </div>
            <div class="orbit orbit-4">
              <div class="orbit-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                </svg>
                <span class="orbit-tooltip">BDD</span>
              </div>
            </div>
            <div class="orbit orbit-5">
              <div class="orbit-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
                <span class="orbit-tooltip">Gym</span>
              </div>
            </div>

            <!-- Central avatar -->
            <div class="avatar-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" class="w-full h-full">
                <defs>
                  <radialGradient id="avatarGlow2" cx="50%" cy="35%" r="55%">
                    <stop offset="0%" stop-color="rgba(0,217,255,0.2)" />
                    <stop offset="100%" stop-color="rgba(0,217,255,0)" />
                  </radialGradient>
                </defs>
                <!-- Glow -->
                <circle cx="60" cy="65" r="55" fill="url(#avatarGlow2)" />
                <!-- Body -->
                <path d="M30 145 Q30 115 60 108 Q90 115 90 145" fill="rgba(0,217,255,0.1)" stroke="rgba(0,217,255,0.6)" stroke-width="1.5" />
                <!-- Neck -->
                <rect x="54" y="85" width="12" height="14" rx="3" fill="rgba(0,217,255,0.06)" stroke="rgba(0,217,255,0.4)" stroke-width="1" />
                <!-- Head -->
                <ellipse cx="60" cy="52" rx="30" ry="36" fill="rgba(0,217,255,0.06)" stroke="rgba(0,217,255,0.6)" stroke-width="1.5" />
                <!-- Hair -->
                <path d="M30 46 Q30 18 60 14 Q90 18 90 46 Q86 33 60 30 Q34 33 30 46Z" fill="rgba(0,217,255,0.12)" stroke="rgba(0,217,255,0.4)" stroke-width="1" />
                <!-- Left eye -->
                <ellipse cx="48" cy="50" rx="4.5" ry="3" fill="rgba(0,217,255,0.8)" />
                <!-- Right eye -->
                <ellipse cx="72" cy="50" rx="4.5" ry="3" fill="rgba(0,217,255,0.8)" />
                <!-- Glasses -->
                <rect x="39" y="44" width="16" height="11" rx="2.5" fill="none" stroke="rgba(0,217,255,0.45)" stroke-width="1" />
                <rect x="65" y="44" width="16" height="11" rx="2.5" fill="none" stroke="rgba(0,217,255,0.45)" stroke-width="1" />
                <line x1="55" y1="50" x2="65" y2="50" stroke="rgba(0,217,255,0.3)" stroke-width="0.8" />
                <!-- Smile -->
                <path d="M50 62 Q60 70 70 62" fill="none" stroke="rgba(0,217,255,0.45)" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </div>

            <!-- Terminal footer -->
            <div class="avatar-terminal">
              <p class="font-mono text-xs text-slate-300 mt-1">alexis_poncey_valdemar</p>
              <p class="font-mono text-xs text-slate-600 mt-0.5"># dev · coach · judoka</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const qualites = [
  'Autonome et débrouillard',
  'Bon sens de la pédagogie',
  'Rigoureux et méthodique',
  "Esprit d'équipe",
]
const infos = [
  { label: 'Formation',    value: 'BUT Informatique' },
  { label: 'École',        value: "IUT d'Amiens" },
  { label: 'Localisation', value: 'Amiens, France' },
  { label: 'Disponible',   value: 'Alternance 2025' },
]
</script>

<style scoped>
.avatar-container {
  position: relative;
  width: 280px;
  height: 340px;
}

.orbit-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 260px;
  height: 260px;
  transform: translate(-50%, -55%);
  border: 1px dashed rgba(0, 217, 255, 0.12);
  border-radius: 50%;
}

.avatar-center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120px;
  height: 150px;
  transform: translate(-50%, -65%);
}

.avatar-terminal {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10, 15, 28, 0.9);
  border: 1px solid rgba(0, 217, 255, 0.15);
  border-radius: 4px;
  padding: 10px 16px;
  width: 200px;
  text-align: left;
}

/* Orbiting icons */
.orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 260px;
  height: 260px;
  transform: translate(-50%, -55%);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  pointer-events: none;
}

.orbit-icon {
  position: absolute;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(10, 15, 28, 0.85);
  border: 1px solid rgba(0, 217, 255, 0.3);
  color: rgba(0, 217, 255, 0.7);
  box-shadow: 0 0 12px rgba(0, 217, 255, 0.08);
  transition: border-color 0.3s, color 0.3s, box-shadow 0.3s;
  pointer-events: auto;
}

.orbit-icon:hover {
  border-color: rgba(0, 217, 255, 0.7);
  color: rgba(0, 217, 255, 1);
  box-shadow: 0 0 20px rgba(0, 217, 255, 0.25);
}

.orbit-tooltip {
  position: absolute;
  bottom: -28px;
  left: 50%;
  transform: translateX(-50%) scale(0.8);
  background: rgba(0, 12, 20, 0.95);
  border: 1px solid rgba(0, 217, 255, 0.4);
  color: #00d9ff;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 10px;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease, transform 0.25s ease;
  box-shadow: 0 0 10px rgba(0, 217, 255, 0.15);
}

.orbit-icon:hover .orbit-tooltip {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}

/* Each orbit with staggered delays for even spacing */
.orbit-1 {
  animation: spin 18s linear infinite;
}
.orbit-1 .orbit-icon {
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  animation: counter-spin 18s linear infinite;
}

.orbit-2 {
  animation: spin 18s linear infinite;
  animation-delay: -3.6s;
}
.orbit-2 .orbit-icon {
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  animation: counter-spin 18s linear infinite;
  animation-delay: -3.6s;
}

.orbit-3 {
  animation: spin 18s linear infinite;
  animation-delay: -7.2s;
}
.orbit-3 .orbit-icon {
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  animation: counter-spin 18s linear infinite;
  animation-delay: -7.2s;
}

.orbit-4 {
  animation: spin 18s linear infinite;
  animation-delay: -10.8s;
}
.orbit-4 .orbit-icon {
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  animation: counter-spin 18s linear infinite;
  animation-delay: -10.8s;
}

.orbit-5 {
  animation: spin 18s linear infinite;
  animation-delay: -14.4s;
}
.orbit-5 .orbit-icon {
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  animation: counter-spin 18s linear infinite;
  animation-delay: -14.4s;
}

@keyframes spin {
  from { transform: translate(-50%, -55%) rotate(0deg); }
  to   { transform: translate(-50%, -55%) rotate(360deg); }
}

@keyframes counter-spin {
  from { transform: translateX(-50%) rotate(0deg); }
  to   { transform: translateX(-50%) rotate(-360deg); }
}
</style>
