<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border-dim' : 'bg-transparent'"
  >
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

      <!-- Logo / Initiales -->
      <a href="#hero" class="font-mono text-accent-cyan font-medium tracking-widest text-sm hover:opacity-70 transition-opacity">
        AP_
      </a>

      <!-- Liens de navigation -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="font-mono text-xs tracking-wider text-slate-400 hover:text-accent-cyan transition-colors duration-200"
          >
            <span class="text-accent-cyan mr-1">{{ link.index }}</span>{{ link.label }}
          </a>
        </li>
      </ul>

      <!-- CTA -->
      <a
        href="mailto:alexis.poncey@example.com"
        class="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan/40 text-accent-cyan font-mono text-xs tracking-wider rounded-sm hover:bg-accent-cyan/10 transition-all duration-200"
      >
        Contact
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>

      <!-- Menu burger mobile -->
      <button
        class="md:hidden text-slate-400 hover:text-accent-cyan"
        @click="mobileOpen = !mobileOpen"
        aria-label="Menu"
      >
        <svg v-if="!mobileOpen" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Menu mobile -->
    <Transition name="slide-down">
      <div
        v-if="mobileOpen"
        class="md:hidden bg-bg-secondary/95 backdrop-blur-md border-b border-border-dim px-6 py-4"
      >
        <ul class="flex flex-col gap-4">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="font-mono text-sm text-slate-400 hover:text-accent-cyan transition-colors"
              @click="mobileOpen = false"
            >
              <span class="text-accent-cyan mr-2">{{ link.index }}</span>{{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const mobileOpen = ref(false)

const links = [
  { index: '01.', label: 'À propos', href: '#about' },
  { index: '02.', label: 'Compétences', href: '#skills' },
  { index: '03.', label: 'Projets', href: '#projects' },
  { index: '04.', label: 'Expérience', href: '#experience' },
  { index: '05.', label: 'Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 50
  })
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
