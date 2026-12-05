<script setup>
import KhmerOrnament from './KhmerOrnament.vue'
import { wedding } from '../data/wedding'
import { adminLoginPath, navigateTo } from '../router'

const { couple, navLinks, hero } = wedding

const openAdmin = () => navigateTo(adminLoginPath)
</script>

<template>
  <footer class="site-footer">
    <div class="footer-pattern" aria-hidden="true"></div>
    <div class="container position-relative text-center">
      <p class="footer-monogram">{{ couple.monogram }}</p>
      <p class="footer-names">{{ couple.groom.english }} &amp; {{ couple.bride.english }}</p>
      <p class="footer-date">{{ hero.dateDisplay }}</p>
      <p class="footer-blessing khmer">សូមអរគុណចំពោះក្តីស្រឡាញ់ និងការគាំទ្ររបស់លោកអ្នក</p>

      <KhmerOrnament class="footer-ornament" light />

      <nav class="footer-nav" aria-label="Footer navigation">
        <a v-for="link in navLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
        <a href="#" class="footer-admin-link" @click.prevent="openAdmin">
          <i class="bi bi-shield-lock"></i> Admin
        </a>
      </nav>

      <div class="footer-copy">
        <span>&copy; {{ new Date().getFullYear() }} {{ couple.groom.english }} &amp; {{ couple.bride.english }}.</span>
        <span class="footer-heart">Made with <i class="bi bi-heart-fill"></i> in Cambodia.By Ne Sokhean</span>
      </div>
    </div>
  </footer>
</template>
