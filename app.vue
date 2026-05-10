<template>
  <div class="bg-grid bg-noise relative min-h-screen">
    <!-- Ligne de scan animée -->
    <div class="scan-line" />

    <!-- Radial glow en haut -->
    <div
      class="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20"
      style="background: radial-gradient(ellipse at center top, rgba(0, 217, 255, 0.4) 0%, transparent 70%);"
    />

    <!-- Navigation -->
    <AppNav />

    <!-- Contenu de la page -->
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// Intersection Observer pour les animations au scroll
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll('.section-fade').forEach((el) => {
    observer.observe(el)
  })
})
</script>
