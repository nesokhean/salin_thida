<script setup>
import KhmerOrnament from './KhmerOrnament.vue'
import { wedding } from '../data/wedding'
import { navigateTo, presentationPath } from '../router'

const { couple } = wedding
const brandName = `${couple.groom.english} & ${couple.bride.english}`
const copyrightYear = 2026
const facebookUrl = 'https://www.facebook.com/share/18q7CE76ZQ/?mibextid=wwXIfr'
const telegramUrl = 'https://t.me/nesokhean'

const goPresentation = () => navigateTo('/presentation')
</script>

<template>
  <footer class="site-footer">
    <div class="footer-pattern" aria-hidden="true"></div>
    <div class="container position-relative text-center">
      <p class="footer-monogram">{{ couple.monogram }}</p>
      <p class="footer-names">{{ brandName }}</p>

      <KhmerOrnament class="footer-ornament" light />

      <div class="footer-meta">
        <p>&copy; {{ copyrightYear }} {{ brandName }}. All rights reserved.</p>
        <p class="footer-heart">
          Made with <span aria-hidden="true">♡</span> in Cambodia
        </p>
        <p>Designed &amp; Developed by Ne Sokhean</p>
      </div>

      <div class="footer-contact">
        <h2 class="footer-contact-title">My Contact Information</h2>

        <div class="footer-socials" aria-label="Contact links">
          <a
            class="footer-social-link"
            :href="facebookUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="bi bi-facebook" aria-hidden="true"></i>
            <span>Facebook</span>
          </a>

          <a
            class="footer-social-link"
            :href="telegramUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram: @nesokhean"
          >
            <i class="bi bi-telegram" aria-hidden="true"></i>
            <span>@nesokhean</span>
          </a>

          <a
            class="footer-social-link"
            :href="presentationPath"
            aria-label="Open TV presentation mode"
            @click.prevent="goPresentation"
          >
            <i class="bi bi-fullscreen" aria-hidden="true"></i>
            <span>Presentation</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-contact {
  padding-top: 1.6rem;
}

.footer-contact-title {
  margin: 0 0 0.85rem;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--gold-soft);
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7rem;
  margin: 0;
}

.footer-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 42px;
  padding: 0.6rem 1.05rem;
  border: 1px solid rgba(228, 210, 169, 0.26);
  border-radius: 999px;
  background: rgba(255, 253, 249, 0.035);
  color: var(--gold-soft);
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-decoration: none;
  transition:
    background var(--transition),
    border-color var(--transition),
    color var(--transition),
    transform var(--transition);
}

.footer-social-link i {
  font-size: 1rem;
  line-height: 1;
}

.footer-social-link:hover,
.footer-social-link:focus-visible {
  border-color: rgba(228, 210, 169, 0.58);
  background: rgba(194, 162, 95, 0.12);
  color: var(--cream);
  outline: none;
  transform: translateY(-1px);
}

.footer-meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-top: 1.4rem;
  border-top: 1px solid rgba(228, 210, 169, 0.14);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: rgba(245, 237, 224, 0.52);
}

.footer-meta p {
  margin: 0;
}

.footer-heart span {
  color: var(--gold);
}

@media (max-width: 420px) {
  .footer-socials {
    gap: 0.55rem;
  }

  .footer-social-link {
    min-width: 124px;
    padding-inline: 0.9rem;
  }
}
</style>
