<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AdminSidebar from '../../components/admin/AdminSidebar.vue'
import AdminNavbar from '../../components/admin/AdminNavbar.vue'
import OverviewPanel from '../../components/admin/OverviewPanel.vue'
import WeddingInfoPanel from '../../components/admin/WeddingInfoPanel.vue'
import EventsPanel from '../../components/admin/EventsPanel.vue'
import GalleryPanel from '../../components/admin/GalleryPanel.vue'
import GuestsPanel from '../../components/admin/GuestsPanel.vue'
import RsvpPanel from '../../components/admin/RsvpPanel.vue'
import WishesPanel from '../../components/admin/WishesPanel.vue'
import { adminLoginPath, navigateTo } from '../../router'
import { authState, logout } from '../../stores/authStore'

const activeTab = ref('overview')
const sidebarOpen = ref(false)
const signingOut = ref(false)

const tabMeta = {
  overview: {
    title: 'Dashboard Overview',
    subtitle: 'A clear view of your invitation activity and wedding content.',
  },
  wedding: {
    title: 'Wedding Information',
    subtitle: 'Manage the public date, venue, invitation text and music.',
  },
  events: {
    title: 'Event Details',
    subtitle: 'Keep every ceremony and reception detail up to date.',
  },
  gallery: {
    title: 'Gallery Photos',
    subtitle: 'Curate the pre-wedding gallery and featured image.',
  },
  guests: {
    title: 'Guest Invitations',
    subtitle: 'Create, edit and share personalized invitation links.',
  },
  rsvps: {
    title: 'RSVP Submissions',
    subtitle: 'Review attendance confirmations from your guests.',
  },
  wishes: {
    title: 'Guest Wishes',
    subtitle: 'Read the blessings guests leave for the couple.',
  },
}

const activeMeta = computed(() => tabMeta[activeTab.value] || tabMeta.overview)

const selectTab = (tab) => {
  activeTab.value = tab
  sidebarOpen.value = false
  window.scrollTo({ top: 0, behavior: 'auto' })
}

const handleLogout = async () => {
  signingOut.value = true
  await logout()
  signingOut.value = false
  navigateTo(adminLoginPath, { replace: true })
}

onMounted(() => {
  document.body.classList.remove('invitation-locked', 'intro-active', 'invitation-opened')
  document.body.classList.add('admin-page-active')
})

onBeforeUnmount(() => {
  document.body.classList.remove('admin-page-active')
})
</script>

<template>
  <div class="dash-page">
    <div class="dash-page__background" aria-hidden="true"></div>

    <AdminSidebar
      :active-tab="activeTab"
      :open="sidebarOpen"
      @select="selectTab"
      @close="sidebarOpen = false"
    />

    <div class="dash-shell">
      <AdminNavbar
        :title="activeMeta.title"
        :subtitle="activeMeta.subtitle"
        :email="authState.email"
        :busy="signingOut"
        @toggle-menu="sidebarOpen = !sidebarOpen"
        @logout="handleLogout"
      />

      <main class="dash-main">
        <OverviewPanel v-if="activeTab === 'overview'" @navigate="selectTab" />
        <WeddingInfoPanel v-else-if="activeTab === 'wedding'" />
        <EventsPanel v-else-if="activeTab === 'events'" />
        <GalleryPanel v-else-if="activeTab === 'gallery'" />
        <GuestsPanel v-else-if="activeTab === 'guests'" />
        <RsvpPanel v-else-if="activeTab === 'rsvps'" />
        <WishesPanel v-else-if="activeTab === 'wishes'" />
      </main>
    </div>

    <div v-if="sidebarOpen" class="dash-overlay" aria-hidden="true" @click="sidebarOpen = false"></div>
  </div>
</template>

<style>
.dash-page {
  --dash-burgundy: #5c1c2b;
  --dash-burgundy-deep: #3e1019;
  --dash-gold: #a9823c;
  --dash-gold-soft: #d9bd7f;
  --dash-cream: #fbf7f0;
  --dash-line: rgba(169, 130, 60, 0.24);
  position: relative;
  min-height: 100vh;
  display: flex;
  background: #f7f0e4;
  color: var(--dash-burgundy-deep);
  overflow-x: hidden;
}

.dash-page__background {
  position: fixed;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(circle at 8% 0%, rgba(194, 162, 95, 0.17), transparent 34%),
    radial-gradient(circle at 96% 12%, rgba(92, 28, 43, 0.08), transparent 36%),
    linear-gradient(180deg, #fbf7f0 0%, #f4ead9 100%);
  pointer-events: none;
}

.dash-page__background::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('../../assets/khmer-pattern.svg');
  background-size: 180px 180px;
  opacity: 0.035;
}

.dash-shell {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
  margin-left: 260px;
}

.dash-sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  width: 260px;
  padding: 1.5rem 1.1rem;
  background: linear-gradient(180deg, #4a1421 0%, #2f0a12 100%);
  color: #f6ead8;
  box-shadow: 18px 0 50px rgba(62, 16, 25, 0.16);
  transition: transform 0.28s ease;
}

.dash-sidebar__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 0.35rem 1.4rem;
  border-bottom: 1px solid rgba(246, 234, 216, 0.14);
}

.dash-sidebar__mark {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(217, 189, 127, 0.46);
  border-radius: 50%;
  color: #f0d49a;
  font-family: Georgia, serif;
  font-size: 0.92rem;
  letter-spacing: 0.04em;
}

.dash-sidebar__brand strong,
.dash-sidebar__brand small {
  display: block;
  line-height: 1.25;
}

.dash-sidebar__brand strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 0.86rem;
  letter-spacing: 0.1em;
}

.dash-sidebar__brand small {
  margin-top: 0.18rem;
  color: rgba(246, 234, 216, 0.6);
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.dash-sidebar__nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  padding: 1.2rem 0;
  overflow-y: auto;
}

.dash-nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.72rem 0.85rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: rgba(246, 234, 216, 0.7);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-align: left;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.dash-nav-item i {
  width: 1.1rem;
  font-size: 0.95rem;
  color: rgba(217, 189, 127, 0.66);
}

.dash-nav-item:hover,
.dash-nav-item.is-active {
  border-color: rgba(217, 189, 127, 0.22);
  background: rgba(255, 248, 236, 0.09);
  color: #fff8ec;
}

.dash-nav-item.is-active i {
  color: #f0d49a;
}

.dash-sidebar__footer {
  padding: 1rem 0.35rem 0;
  border-top: 1px solid rgba(246, 234, 216, 0.14);
}

.dash-sidebar__home {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #f0d49a;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-decoration: none;
}

.dash-sidebar__footer p {
  display: flex;
  gap: 0.42rem;
  margin: 0.85rem 0 0;
  color: rgba(246, 234, 216, 0.46);
  font-size: 0.64rem;
  line-height: 1.55;
}

.dash-navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 88px;
  padding: 0.85rem clamp(1.1rem, 3vw, 2.4rem);
  border-bottom: 1px solid var(--dash-line);
  background: rgba(251, 247, 240, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.dash-navbar__left,
.dash-navbar__right {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.dash-navbar__eyebrow {
  margin: 0 0 0.15rem;
  color: var(--dash-gold);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.dash-navbar h1 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.15rem, 2.4vw, 1.55rem);
  font-weight: 400;
  letter-spacing: -0.01em;
}

.dash-navbar__subtitle {
  margin: 0.22rem 0 0;
  color: #8b7565;
  font-size: 0.74rem;
}

.dash-menu-button {
  display: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--dash-line);
  border-radius: 8px;
  background: #fffdf9;
  color: var(--dash-burgundy);
  font-size: 1.2rem;
}

.dash-navbar__account {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding-right: 0.9rem;
  border-right: 1px solid var(--dash-line);
}

.dash-navbar__avatar {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #5c1c2b;
  color: #f0d49a;
  font-size: 0.95rem;
}

.dash-navbar__account small,
.dash-navbar__account strong {
  display: block;
  line-height: 1.25;
}

.dash-navbar__account small {
  color: #9a8068;
  font-size: 0.58rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.dash-navbar__account strong {
  max-width: 210px;
  overflow: hidden;
  color: #4a1421;
  font-size: 0.76rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dash-logout {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 38px;
  padding: 0.45rem 0.9rem;
  border: 1px solid rgba(138, 35, 56, 0.24);
  border-radius: 999px;
  background: #fff8f5;
  color: #8a2338;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.dash-logout:hover {
  background: #8a2338;
  color: #fff8f5;
}

.dash-main {
  position: relative;
  width: min(1240px, calc(100% - clamp(2rem, 5vw, 4rem)));
  margin: 0 auto;
  padding: 2rem 0 4rem;
}

.dash-panel {
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  animation: dash-fade 0.35s ease both;
}

@keyframes dash-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dash-eyebrow {
  margin: 0 0 0.3rem;
  color: var(--dash-gold);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.dash-panel h2,
.dash-card h2 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.55rem, 3vw, 2rem);
  font-weight: 400;
  letter-spacing: -0.01em;
}

.dash-panel-head,
.dash-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.dash-panel-head > div > p:last-child,
.dash-welcome > div > p:last-child {
  max-width: 620px;
  margin: 0.4rem 0 0;
  color: #806b5e;
  font-size: 0.84rem;
  line-height: 1.65;
}

.dash-panel-head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.dash-welcome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(1.4rem, 3vw, 2rem);
  border: 1px solid var(--dash-line);
  border-radius: 12px;
  background:
    radial-gradient(circle at 90% 10%, rgba(169, 130, 60, 0.15), transparent 32%),
    linear-gradient(135deg, #fffdf9 0%, #f7efe1 100%);
  box-shadow: 0 18px 45px rgba(62, 16, 25, 0.06);
}

.dash-welcome h2 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.6rem, 3.4vw, 2.2rem);
  font-weight: 400;
}

.dash-welcome__seal {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 66px;
  height: 66px;
  border: 1px solid rgba(169, 130, 60, 0.42);
  border-radius: 50%;
  background: #fffaf0;
  color: var(--dash-gold);
  font-size: 1.5rem;
  box-shadow: 0 0 0 9px rgba(169, 130, 60, 0.06);
}

.dash-stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
}

.dash-stat-grid--compact {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.dash-stat-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 154px;
  padding: 1.15rem;
  border: 1px solid var(--dash-line);
  border-radius: 10px;
  background: #fffdf9;
  color: var(--dash-burgundy-deep);
  text-align: left;
  box-shadow: 0 12px 30px rgba(62, 16, 25, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.dash-stat-card:hover {
  transform: translateY(-3px);
  border-color: rgba(169, 130, 60, 0.45);
  box-shadow: 0 18px 38px rgba(62, 16, 25, 0.09);
}

.dash-stat-card__icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin-bottom: 0.8rem;
  border-radius: 9px;
  background: #f7efe1;
  color: var(--dash-burgundy);
  font-size: 1rem;
}

.dash-stat-card--green .dash-stat-card__icon {
  background: #eaf5ee;
  color: #2d6a4f;
}

.dash-stat-card--amber .dash-stat-card__icon {
  background: #fdf1df;
  color: #a45d0b;
}

.dash-stat-card--gold .dash-stat-card__icon {
  background: #fbf2da;
  color: #a9823c;
}

.dash-stat-card__label {
  color: #806b5e;
  font-size: 0.67rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.dash-stat-card strong {
  margin: 0.25rem 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.9rem;
  font-weight: 400;
  line-height: 1;
}

.dash-stat-card small {
  color: #9a8576;
  font-size: 0.68rem;
}

.dash-mini-stat {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.95rem 1.1rem;
  border: 1px solid var(--dash-line);
  border-radius: 9px;
  background: #fffdf9;
}

.dash-mini-stat span {
  color: #806b5e;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.dash-mini-stat strong {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.4rem;
  font-weight: 400;
}

.dash-two-col {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: 1rem;
}

.dash-card {
  padding: clamp(1.05rem, 2.4vw, 1.5rem);
  border: 1px solid var(--dash-line);
  border-radius: 10px;
  background: #fffdf9;
  box-shadow: 0 12px 32px rgba(62, 16, 25, 0.04);
}

.dash-card__head {
  margin-bottom: 1rem;
}

.dash-card h3 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.2rem;
  font-weight: 400;
}

.dash-card__sub {
  margin: 0.25rem 0 0;
  color: #9a8576;
  font-size: 0.72rem;
}

.dash-card__icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #f7efe1;
  color: var(--dash-gold);
  font-size: 1.05rem;
}

.dash-link-button {
  border: 0;
  background: transparent;
  color: #8a2338;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.dash-link-button:disabled {
  opacity: 0.6;
}

.dash-empty {
  display: grid;
  place-items: center;
  gap: 0.5rem;
  min-height: 140px;
  padding: 1.5rem;
  border: 1px dashed rgba(169, 130, 60, 0.32);
  border-radius: 9px;
  color: #9a8576;
  font-size: 0.82rem;
  text-align: center;
}

.dash-empty i {
  color: var(--dash-gold);
  font-size: 1.5rem;
}

.dash-mini-list {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dash-mini-list li {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.68rem 0;
  border-bottom: 1px solid rgba(169, 130, 60, 0.14);
}

.dash-mini-list li:last-child {
  border-bottom: 0;
}

.dash-mini-list__dot {
  flex: 0 0 auto;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #a9823c;
}

.dash-mini-list__dot.is-yes {
  background: #2d6a4f;
}

.dash-mini-list__dot.is-no {
  background: #a4404f;
}

.dash-mini-list strong,
.dash-mini-list small {
  display: block;
}

.dash-mini-list strong {
  font-size: 0.78rem;
}

.dash-mini-list small {
  color: #9a8576;
  font-size: 0.68rem;
}

.dash-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.28rem 0.6rem;
  border-radius: 999px;
  background: #eaf5ee;
  color: #2d6a4f;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.dash-security-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dash-security-list li {
  display: flex;
  gap: 0.55rem;
  color: #6f5a4c;
  font-size: 0.76rem;
}

.dash-security-list i {
  color: #2d6a4f;
  font-weight: 700;
}

.dash-security-email {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  margin: 1.1rem 0 0;
  padding: 0.75rem;
  border-radius: 8px;
  background: #faf4e8;
}

.dash-security-email span {
  color: #9a8576;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.dash-security-email strong {
  overflow-wrap: anywhere;
  font-size: 0.76rem;
}

.dash-security-note {
  margin: 0.8rem 0 0;
  color: #9a8576;
  font-size: 0.7rem;
}

.dash-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.8rem 1rem;
  border: 1px solid var(--dash-line);
  border-radius: 8px;
  background: #fbf4e6;
  color: #6f4a3a;
  font-size: 0.8rem;
  line-height: 1.55;
}

.dash-alert i {
  margin-top: 0.08rem;
  color: var(--dash-gold);
}

.dash-alert--error {
  border-color: rgba(138, 35, 56, 0.3);
  background: #fff2f3;
  color: #8a2338;
}

.dash-alert--error i {
  color: #8a2338;
}

.dash-alert--success {
  border-color: rgba(45, 106, 79, 0.28);
  background: #eef8f1;
  color: #2d6a4f;
}

.dash-alert--success i {
  color: #2d6a4f;
}

.dash-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.dash-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.dash-field {
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
}

.dash-field--full {
  grid-column: 1 / -1;
}

.dash-field > span {
  color: #5c1c2b;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.dash-field input,
.dash-field textarea,
.dash-field select {
  width: 100%;
  border: 1px solid rgba(169, 130, 60, 0.34);
  border-radius: 6px;
  background: #fffdf9;
  padding: 0.62rem 0.72rem;
  color: #3e1019;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.dash-field textarea {
  resize: vertical;
}

.dash-field input:focus,
.dash-field textarea:focus,
.dash-field select:focus {
  outline: none;
  border-color: #a9823c;
  box-shadow: 0 0 0 0.18rem rgba(169, 130, 60, 0.13);
}

.dash-field small {
  color: #9a8576;
  font-size: 0.64rem;
  line-height: 1.45;
}

.dash-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  flex-wrap: wrap;
  padding-top: 0.25rem;
}

.dash-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.58rem 1.05rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.dash-btn--primary {
  border: 1px solid transparent;
  background: linear-gradient(135deg, #7f2335, #5c1c2b);
  color: #fffaf0;
  box-shadow: 0 10px 24px rgba(92, 28, 43, 0.2);
}

.dash-btn--primary:hover {
  transform: translateY(-1px);
  color: #fffaf0;
  box-shadow: 0 14px 30px rgba(92, 28, 43, 0.28);
}

.dash-btn--outline {
  border: 1px solid rgba(169, 130, 60, 0.44);
  background: transparent;
  color: #6f4a3a;
}

.dash-btn--outline:hover {
  background: #f7efe1;
  color: #5c1c2b;
}

.dash-hint {
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0.7rem 0.85rem;
  border-radius: 7px;
  background: #faf4e8;
  color: #806b5e;
  font-size: 0.72rem;
  line-height: 1.55;
}

.dash-hint i {
  color: var(--dash-gold);
}

.dash-hint--import {
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
}

.dash-hint--import span {
  flex: 1;
  min-width: 160px;
}

.dash-item-card__actions,
.dash-gallery-card__actions,
.dash-gallery-card__move {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.dash-icon-button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--dash-line);
  border-radius: 6px;
  background: #fffdf9;
  color: #6f4a3a;
  font-size: 0.76rem;
}

.dash-icon-button:hover {
  background: #f7efe1;
  color: #5c1c2b;
}

.dash-icon-button--danger {
  border-color: rgba(138, 35, 56, 0.22);
  color: #8a2338;
}

.dash-icon-button--danger:hover {
  background: #fff2f3;
  color: #7f2335;
}

.dash-gallery-admin {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.dash-gallery-card {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 0.8rem;
  padding: 0.8rem;
  border: 1px solid var(--dash-line);
  border-radius: 9px;
  background: #fffdf9;
}

.dash-gallery-card__preview {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 120px;
  overflow: hidden;
  border-radius: 7px;
  background: #f4ecdd;
  color: #b79b6e;
  font-size: 1.4rem;
}

.dash-gallery-card__preview img {
  width: 100%;
  height: 100%;
  min-height: 120px;
  object-fit: cover;
}

.dash-gallery-card__featured {
  position: absolute;
  left: 0.35rem;
  bottom: 0.35rem;
  padding: 0.18rem 0.45rem;
  border-radius: 999px;
  background: rgba(92, 28, 43, 0.9);
  color: #f4dba0;
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.dash-gallery-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dash-gallery-card__actions {
  justify-content: space-between;
  margin-top: 0.25rem;
}

.dash-split {
  display: grid;
  grid-template-columns: minmax(250px, 0.72fr) minmax(0, 1.6fr);
  gap: 1rem;
  align-items: start;
}

.dash-bulk {
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(169, 130, 60, 0.2);
}

.dash-bulk__toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border: 0;
  background: transparent;
  color: #5c1c2b;
  font-size: 0.72rem;
  font-weight: 600;
  text-align: left;
}

.dash-bulk__body {
  margin-top: 0.8rem;
}

.dash-bulk__help,
.dash-bulk__message {
  margin: 0.45rem 0;
  color: #9a8576;
  font-size: 0.68rem;
  line-height: 1.5;
}

.dash-bulk__message.is-error,
.dash-inline-error {
  color: #8a2338;
}

.dash-inline-error {
  margin: 0;
  font-size: 0.72rem;
}

.dash-search {
  position: relative;
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
}

.dash-search > i {
  position: absolute;
  left: 0.8rem;
  color: #a9823c;
  font-size: 0.8rem;
}

.dash-search input {
  width: 100%;
  min-height: 40px;
  border: 1px solid rgba(169, 130, 60, 0.3);
  border-radius: 999px;
  background: #fffdf9;
  padding: 0.45rem 2.3rem 0.45rem 2.2rem;
  color: #3e1019;
  font-size: 0.78rem;
}

.dash-search input:focus {
  outline: none;
  border-color: #a9823c;
  box-shadow: 0 0 0 0.18rem rgba(169, 130, 60, 0.12);
}

.dash-search button {
  position: absolute;
  right: 0.65rem;
  border: 0;
  background: transparent;
  color: #9a8576;
  padding: 0.3rem;
}

.dash-search--compact {
  width: min(240px, 100%);
  margin-bottom: 0;
}

.dash-filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.9rem;
}

.dash-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.7rem;
  border: 1px solid rgba(169, 130, 60, 0.3);
  border-radius: 999px;
  background: #fffdf9;
  color: #6f4a3a;
  font-size: 0.66rem;
  font-weight: 600;
}

.dash-filter-chip span {
  display: grid;
  place-items: center;
  min-width: 17px;
  height: 17px;
  padding: 0 0.2rem;
  border-radius: 999px;
  background: #f4ecdd;
  color: #8a2338;
  font-size: 0.56rem;
}

.dash-filter-chip.is-active {
  border-color: #5c1c2b;
  background: #5c1c2b;
  color: #fff8ec;
}

.dash-filter-chip.is-active span {
  background: rgba(255, 248, 236, 0.18);
  color: #fff8ec;
}

.dash-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
}

.dash-toolbar .dash-search {
  flex: 1;
  margin-bottom: 0;
}

.dash-toolbar .dash-filter-chips {
  margin-bottom: 0;
}

.dash-response-list {
  display: flex;
  flex-direction: column;
}

.dash-response {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid rgba(169, 130, 60, 0.15);
}

.dash-response:last-child {
  border-bottom: 0;
}

.dash-response__avatar {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #f7efe1;
  color: #8a2338;
  font-family: Georgia, serif;
  font-size: 0.95rem;
}

.dash-response__body {
  flex: 1;
  min-width: 0;
}

.dash-response__head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.dash-response__head strong {
  font-size: 0.8rem;
}

.dash-response__status {
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.dash-response__status.is-yes {
  background: #eaf5ee;
  color: #2d6a4f;
}

.dash-response__status.is-no {
  background: #fff2f3;
  color: #8a2338;
}

.dash-response__message {
  margin: 0.35rem 0 0;
  color: #6f5a4c;
  font-size: 0.8rem;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.dash-response__date {
  display: block;
  margin-top: 0.3rem;
  color: #a18a77;
  font-size: 0.62rem;
}

.dash-wish-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
}

.dash-wish {
  position: relative;
  padding: 1rem;
  border: 1px solid rgba(169, 130, 60, 0.2);
  border-radius: 9px;
  background: #fffdf9;
}

.dash-wish > i {
  color: rgba(169, 130, 60, 0.4);
  font-size: 1.3rem;
}

.dash-wish > p {
  margin: 0.3rem 0 0.8rem;
  color: #5e4a40;
  font-size: 0.82rem;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.dash-wish footer {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(169, 130, 60, 0.14);
}

.dash-wish footer > span {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #5c1c2b;
  color: #f0d49a;
  font-family: Georgia, serif;
  font-size: 0.8rem;
}

.dash-wish footer > div {
  flex: 1;
  min-width: 0;
}

.dash-wish footer strong,
.dash-wish footer small {
  display: block;
}

.dash-wish footer strong {
  font-size: 0.74rem;
}

.dash-wish footer small {
  color: #9a8576;
  font-size: 0.62rem;
}

.admin-toast {
  position: fixed;
  right: 1.4rem;
  bottom: 1.4rem;
  z-index: 6000;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  max-width: min(360px, calc(100vw - 2rem));
  padding: 0.85rem 1.1rem;
  border: 1px solid rgba(169, 130, 60, 0.4);
  border-radius: 999px;
  background: #3e1019;
  color: #fff8ec;
  font-size: 0.76rem;
  box-shadow: 0 18px 45px rgba(30, 6, 12, 0.3);
}

.admin-toast i {
  color: #f0d49a;
}

.admin-toast-enter-active,
.admin-toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.admin-toast-enter-from,
.admin-toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.dash-overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(30, 8, 13, 0.48);
  backdrop-filter: blur(2px);
}

@media (max-width: 991.98px) {
  .dash-shell {
    margin-left: 0;
  }

  .dash-sidebar {
    transform: translateX(-100%);
  }

  .dash-sidebar.is-open {
    transform: translateX(0);
  }

  .dash-menu-button {
    display: grid;
  }

  .dash-navbar__account {
    display: none;
  }

  .dash-stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dash-two-col,
  .dash-split {
    grid-template-columns: minmax(0, 1fr);
  }

  .dash-gallery-admin {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 767.98px) {
  .dash-main {
    width: calc(100% - 1.5rem);
    padding: 1.2rem 0 3rem;
  }

  .dash-navbar {
    flex-wrap: wrap;
    min-height: auto;
    padding: 0.8rem 0.9rem;
  }

  .dash-navbar__right {
    width: 100%;
    justify-content: flex-end;
  }

  .dash-navbar__subtitle {
    display: none;
  }

  .dash-panel-head {
    flex-direction: column;
  }

  .dash-welcome {
    align-items: flex-start;
  }

  .dash-welcome__seal {
    width: 50px;
    height: 50px;
    font-size: 1.1rem;
  }

  .dash-stat-grid,
  .dash-stat-grid--compact {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dash-form-grid,
  .dash-wish-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .dash-gallery-card {
    grid-template-columns: minmax(0, 1fr);
  }

  .dash-gallery-card__preview {
    min-height: 160px;
  }

  .dash-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .dash-search--compact {
    width: 100%;
    margin-top: 0.7rem;
  }

  .dash-card__head {
    flex-wrap: wrap;
  }
}

@media (max-width: 479.98px) {
  .dash-stat-card {
    min-height: 138px;
    padding: 0.9rem;
  }

  .dash-stat-card strong {
    font-size: 1.55rem;
  }

  .dash-mini-stat {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
  }

  .dash-form-actions {
    justify-content: stretch;
  }

  .dash-form-actions .dash-btn {
    width: 100%;
  }

  .admin-toast {
    right: 0.75rem;
    bottom: 0.75rem;
    left: 0.75rem;
    border-radius: 10px;
  }
}
</style>
