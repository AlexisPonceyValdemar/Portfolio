<template>
  <div class="bg-grid relative min-h-screen">
    <div id="particles-js" class="fixed inset-0 z-0" />
    <div id="cursor-dot" />
    <div id="cursor-ring" />
    <div class="scan-line" />
    <div class="relative z-10">
      <AppNav />
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  /* ---- Cursor ---- */
  const dot  = document.getElementById('cursor-dot')!
  const ring = document.getElementById('cursor-ring')!

  let mouseX = 0, mouseY = 0
  let ringX  = 0, ringY  = 0

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
    dot.style.left = mouseX + 'px'
    dot.style.top  = mouseY + 'px'
  })

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.12
    ringY += (mouseY - ringY) * 0.12
    ring.style.left = ringX + 'px'
    ring.style.top  = ringY + 'px'
    requestAnimationFrame(animateRing)
  }
  animateRing()

  document.querySelectorAll('a, button, [role="button"], .glow-border').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
  })
  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'))
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'))

  /* ---- Particles ---- */
  const initParticles = () => {
    if ((window as any).particlesJS) {
      ;(window as any).particlesJS('particles-js', {
        particles: {
          number:      { value: 120, density: { enable: true, value_area: 800 } },
          color:       { value: '#00d9ff' },
          shape:       { type: 'circle' },
          opacity:     { value: 0.75, random: false },
          size:        { value: 3, random: true },
          line_linked: { enable: true, distance: 150, color: '#00d9ff', opacity: 0.45, width: 1 },
          move:        { enable: true, speed: 1.2, direction: 'none', random: true, out_mode: 'out' },
        },
        interactivity: {
          detect_on: 'window',
          events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize:  true,
          },
          modes: {
            repulse: { distance: 140, duration: 0.4 },
            push:    { particles_nb: 3 },
          },
        },
        retina_detect: true,
      })
    } else {
      setTimeout(initParticles, 150)
    }
  }
  initParticles()

  /* ---- Scroll reveal ---- */
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
    { threshold: 0.1 }
  )
  document.querySelectorAll('.section-fade').forEach((el) => observer.observe(el))
})
</script>

<!-- Styles curseur losange -->
<style>
body { cursor: none !important; }
a, button, [role="button"] { cursor: none !important; }

#cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  background: linear-gradient(135deg, #00d9ff, #0090ff);
  border-radius: 2px;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 10px rgba(0, 217, 255, 0.5), 0 0 25px rgba(0, 217, 255, 0.15);
  transition: width 0.2s ease, height 0.2s ease, box-shadow 0.2s ease, border-radius 0.2s ease;
}

#cursor-dot::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: rgba(0, 217, 255, 0.3);
  transform: translate(-50%, -50%);
  animation: cursor-breathe 2.5s ease-in-out infinite;
}

#cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  width: 32px;
  height: 32px;
  background: transparent;
  border: 1.5px solid rgba(0, 217, 255, 0.2);
  border-radius: 4px;
  pointer-events: none;
  z-index: 10000;
  transform: translate(-50%, -50%) rotate(45deg);
  transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease, border-radius 0.3s ease, transform 0.3s ease;
}

body.cursor-hover #cursor-dot  {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: 0 0 16px rgba(0, 217, 255, 0.8), 0 0 35px rgba(0, 217, 255, 0.3);
}
body.cursor-hover #cursor-ring {
  width: 48px;
  height: 48px;
  border-color: rgba(0, 217, 255, 0.12);
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(0deg);
}

body.cursor-click #cursor-dot  {
  width: 6px;
  height: 6px;
  box-shadow: 0 0 24px rgba(0, 217, 255, 1), 0 0 50px rgba(0, 217, 255, 0.4);
}
body.cursor-click #cursor-ring {
  width: 20px;
  height: 20px;
  border-color: rgba(0, 217, 255, 0.6);
}

@keyframes cursor-breathe {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  50%      { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
}
</style>
