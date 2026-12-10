<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { homePath, navigateTo } from '../router'
import { wedding } from '../data/wedding'

const goHome = () => navigateTo('/')

onMounted(() => {
  document.body.classList.remove(
    'admin-page-active',
    'invitation-locked',
    'intro-active',
    'invitation-opened',
  )
  document.body.classList.add('guest-page-active')
  document.title = `Page not found | ${wedding.couple.groom.english} & ${wedding.couple.bride.english}`
})

onBeforeUnmount(() => {
  document.body.classList.remove('guest-page-active')
})
</script>

<template>
  <div class="not-found-page">
    <div class="not-found-pattern" aria-hidden="true"></div>

    <main class="not-found-main">
      <section class="not-found-card" aria-labelledby="not-found-title">
        <span class="not-found-mark">{{ wedding.couple.monogram }}</span>

        <p class="not-found-eyebrow">404 · Page Not Found</p>
        <h1 id="not-found-title">This page is not part of the invitation.</h1>
        <p class="not-found-copy">
          The link may be incorrect or may have moved. The wedding invitation and guest wishes
          are still available from the home page.
        </p>

        <a class="btn btn-gold not-found-action" :href="homePath" @click.prevent="goHome">
          <i class="bi bi-arrow-left"></i> Return to invitation
        </a>
      </section>
    </main>
  </div>
</template>

<style scoped>
.not-found-page {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: 2rem 1.25rem;
  overflow: hidden;
  background:
    radial-gradient(circle at 12% 10%, rgba(194, 162, 95, 0.2), transparent 34%),
    radial-gradient(circle at 88% 86%, rgba(92, 28, 43, 0.1), transparent 36%),
    linear-gradient(145deg, #fbf7f0 0%, #f4ead9 100%);
  color: #3e1019;
}

.not-found-pattern {
  position: fixed;
  inset: 0;
  background-image: url('../assets/khmer-pattern.svg');
  background-size: 190px 190px;
  opacity: 0.04;
  pointer-events: none;
}

.not-found-main {
  position: relative;
  z-index: 1;
  width: min(720px, 100%);
}

.not-found-card {
  display: grid;
  justify-items: center;
  padding: clamp(2rem, 6vw, 3.5rem);
  border: 1px solid rgba(169, 130, 60, 0.3);
  border-radius: 24px;
  background: rgba(255, 253, 249, 0.88);
  text-align: center;
  box-shadow: 0 28px 70px rgba(62, 16, 25, 0.1);
  backdrop-filter: blur(8px);
}

.not-found-mark {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  margin-bottom: 1.35rem;
  border: 1px solid rgba(169, 130, 60, 0.48);
  border-radius: 50%;
  background: #5c1c2b;
  color: #f4dba0;
  font-family: var(--font-serif);
  font-size: 1rem;
  letter-spacing: 0.04em;
  box-shadow: 0 0 0 9px rgba(169, 130, 60, 0.07);
}

.not-found-eyebrow {
  margin: 0 0 0.8rem;
  color: #a9823c;
  font-family: var(--font-sans);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.not-found-card h1 {
  max-width: 540px;
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.9rem, 5vw, 3rem);
  font-weight: 500;
  line-height: 1.15;
  color: #3e1019;
}

.not-found-copy {
  max-width: 500px;
  margin: 1rem 0 1.6rem;
  color: #7d6a5f;
  font-size: 0.9rem;
  line-height: 1.8;
}

.not-found-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0.7rem 1.35rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

@media (max-width: 480px) {
  .not-found-card {
    padding: 1.75rem 1.2rem;
    border-radius: 18px;
  }

  .not-found-copy {
    font-size: 0.84rem;
  }
}
</style>
