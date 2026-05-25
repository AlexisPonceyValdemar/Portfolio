<template>
  <section id="studloc" class="py-28 px-6 bg-bg-secondary/40">
    <div class="max-w-4xl mx-auto">
      <div class="section-fade">

        <div class="mb-14">
          <p class="font-mono text-accent-cyan text-xs tracking-[0.25em] mb-4">EXPÉRIENCE DÉTAILLÉE</p>
          <div class="accent-line w-16 mb-6" />
          <h2 class="font-display text-4xl font-bold text-slate-100 mb-4">
            Stud'Loc — le projet qui m'a tout appris<span class="text-accent-cyan">.</span>
          </h2>
          <div class="flex flex-wrap gap-3">
            <span class="tag">Avril – Juin 2024</span>
            <span class="tag">8 semaines</span>
            <span class="tag">Full-stack</span>
            <span class="tag">En binôme</span>
          </div>
        </div>

        <div class="space-y-12 text-slate-400 leading-relaxed">

          <!-- 01 Contexte -->
          <div>
            <h3 class="font-display text-xl font-semibold text-slate-200 mb-4 flex items-center gap-3">
              <span class="w-7 h-7 flex items-center justify-center bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm font-mono text-xs text-accent-cyan">01</span>
              Le contexte : un vrai problème à résoudre
            </h3>
            <p class="mb-4">
              Le brief était simple sur le papier : une plateforme qui met en relation propriétaires
              et étudiants cherchant un logement. En pratique, ça impliquait des rôles multiples,
              des annonces, des demandes, des documents, une messagerie — bref, une vraie application métier.
            </p>
            <p>
              Avec mon binôme <span class="text-slate-200">Millan Le Dû</span>, supervisés par
              <span class="text-slate-200">Mme BIELAWSKI Chantal</span>, on a eu 8 semaines pour
              aller de la feuille blanche jusqu'à un site en production accessible en ligne.
            </p>
          </div>

          <!-- 02 Missions -->
          <div>
            <h3 class="font-display text-xl font-semibold text-slate-200 mb-4 flex items-center gap-3">
              <span class="w-7 h-7 flex items-center justify-center bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm font-mono text-xs text-accent-cyan">02</span>
              Ce que j'ai concrètement fait
            </h3>
            <div class="grid sm:grid-cols-2 gap-4">
              <div v-for="m in missions" :key="m.title" class="bg-bg-card border border-border-dim rounded-sm p-4">
                <p class="font-mono text-xs text-accent-cyan mb-2">{{ m.title }}</p>
                <p class="text-sm text-slate-400">{{ m.description }}</p>
              </div>
            </div>
          </div>

          <!-- 03 Difficultés -->
          <div>
            <h3 class="font-display text-xl font-semibold text-slate-200 mb-4 flex items-center gap-3">
              <span class="w-7 h-7 flex items-center justify-center bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm font-mono text-xs text-accent-cyan">03</span>
              Les vraies difficultés — et comment on s'en est sortis
            </h3>
            <div class="space-y-6">
              <div v-for="c in challenges" :key="c.problem" class="border-l-2 border-accent-cyan/25 pl-5">
                <p class="font-medium text-slate-200 mb-1">{{ c.problem }}</p>
                <p class="text-sm mb-2">{{ c.context }}</p>
                <p class="text-sm">
                  <span class="font-mono text-accent-cyan text-xs">→ Solution : </span>
                  <span class="text-slate-300">{{ c.solution }}</span>
                </p>
              </div>
            </div>
          </div>

          <!-- 04 Choix techniques -->
          <div>
            <h3 class="font-display text-xl font-semibold text-slate-200 mb-4 flex items-center gap-3">
              <span class="w-7 h-7 flex items-center justify-center bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm font-mono text-xs text-accent-cyan">04</span>
              Les choix techniques et pourquoi
            </h3>
            <div class="space-y-3">
              <div v-for="t in techChoices" :key="t.tech" class="flex items-start gap-3 bg-bg-card border border-border-dim rounded-sm px-4 py-3">
                <span class="font-mono text-xs text-accent-cyan shrink-0 mt-0.5 w-28">{{ t.tech }}</span>
                <span class="text-sm text-slate-400">{{ t.why }}</span>
              </div>
            </div>
          </div>

          <!-- 05 Réflexion PN -->
          <div class="bg-bg-card border border-accent-cyan/20 rounded-sm p-6">
            <h3 class="font-display text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
              <span class="w-7 h-7 flex items-center justify-center bg-accent-cyan/10 border border-accent-cyan/30 rounded-sm font-mono text-xs text-accent-cyan">05</span>
              Prise de recul — compétences acquises (PN BUT Informatique)
            </h3>
            <div class="space-y-4">
              <div v-for="c in pnComps" :key="c.label" class="flex items-start gap-4">
                <div class="w-2 h-2 rounded-full bg-accent-cyan shrink-0 mt-2" />
                <div>
                  <p class="font-mono text-xs text-accent-cyan mb-1">{{ c.label }}</p>
                  <p class="text-sm text-slate-400">{{ c.content }}</p>
                </div>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-border-dim">
              <p class="text-sm text-slate-500 italic">
                "Ce projet m'a fait passer d'un développeur qui code à un développeur qui pense
                son architecture. La différence entre un exercice scolaire et un vrai produit,
                c'est que chaque décision a des conséquences réelles — et ça, ça change tout."
              </p>
              <p class="font-mono text-xs text-accent-cyan mt-3">— Alexis Poncey Valdemar</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const missions = [
  { title: 'UI/UX & Maquettage',      description: 'Conception des maquettes sous Figma avant de les traduire en composants Vue.js + Tailwind CSS.' },
  { title: 'Messagerie temps réel',   description: 'Implémentation d\'un système de messagerie par polling (3s) entre propriétaires et étudiants.' },
  { title: 'Gestion des documents',   description: 'Upload sécurisé des pièces justificatives (Cloudflare R2) avec contrôle d\'accès par rôle.' },
  { title: 'Déploiement production',  description: 'Configuration complète VPS OVHCloud : Nginx, SSL Let\'s Encrypt, PM2, DNS Cloudflare.' },
  { title: 'Offres & statuts',         description: 'Gestion du cycle de vie des annonces (ACTIVE / INACTIVE / ARCHIVED) via Prisma enum.' },
  { title: 'Authentification',        description: 'Sessions sécurisées avec sidebase/nuxt-auth et gestion des rôles propriétaire/étudiant.' },
]

const challenges = [
  {
    problem: 'Choisir l\'hébergeur au bon rapport qualité/prix',
    context:  'Railway et Vercel offraient des plans gratuits séduisants, mais incompatibles avec notre polling qui génère des requêtes continues toutes les 3 secondes.',
    solution: 'VPS OVHCloud à 3,99€/mois — contrôle total, coût fixe prévisible et aucune limite de requêtes.',
  },
  {
    problem: 'Sécuriser l\'accès aux documents privés',
    context:  'Les pièces justificatives ne devaient jamais être accessibles via URL publique directe.',
    solution: 'URLs pré-signées Cloudflare R2 avec expiration courte, générées côté serveur après vérification des droits.',
  },
  {
    problem: 'Gérer la complexité croissante du schéma Prisma',
    context:  'Les relations entre modèles se sont multipliées et les migrations devenaient risquées.',
    solution: 'Stratégie de migration incrémentale avec snapshots et documentation de chaque changement de schéma.',
  },
]

const techChoices = [
  { tech: 'Nuxt 3',        why: 'SSR natif, routing automatique et excellent écosystème Vue — idéal pour des pages dynamiques.' },
  { tech: 'Prisma ORM',    why: 'Typage fort TypeScript, migrations versionnées et requêtes intuitives vs SQL brut.' },
  { tech: 'Cloudflare R2', why: 'Stockage objet sans frais de sortie — bien plus économique que S3 pour notre usage.' },
  { tech: 'Resend',        why: 'API email simple et fiable pour les notifications avec templates HTML propres.' },
  { tech: 'OVHCloud VPS',  why: 'Pleine maîtrise de l\'infra (Nginx, PM2, SSL) sans contraintes de PaaS.' },
]

const pnComps = [
  { label: 'Réaliser un développement d\'application',    content: 'Application complète de A à Z : analyse du besoin, modélisation, développement, tests et mise en production.' },
  { label: 'Gérer des données de l\'information',         content: 'Modélisation relationnelle, migrations Prisma, optimisation des requêtes et sécurisation des données sensibles.' },
  { label: 'Administrer des systèmes informatiques',      content: 'Configuration d\'un VPS Linux from scratch : Nginx reverse proxy, SSL, PM2, variables d\'environnement sécurisées.' },
  { label: 'Conduire un projet',                          content: 'Organisation en sprints, gestion des priorités, arbitrages techniques face aux contraintes de temps.' },
  { label: 'Collaborer au sein d\'une équipe',            content: 'Travail en binôme avec Git/GitHub (branches, PRs, conflits), points réguliers avec la tutrice IUT.' },
]
</script>
