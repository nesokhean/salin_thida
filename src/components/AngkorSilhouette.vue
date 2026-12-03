<template>
  <svg
    class="angkor-silhouette"
    viewBox="0 0 1200 260"
    preserveAspectRatio="xMidYMax meet"
    fill="none"
    aria-hidden="true"
  >
    <g fill="currentColor">
      <path d="M0 260h1200v-8H0z" />
      <path d="M168 252h864v-16H168z" opacity="0.9" />
      <path d="M298 236h604v-10H298z" opacity="0.85" />
      <path d="M320 226h-48v-26h15v-25h10v-25l9-20 9 20v25h10v25h15v26z" opacity="0.72" />
      <path d="M880 226h48v-26h-15v-25h-10v-25l-9-20-9 20v25h-10v25h-15v26z" opacity="0.72" />
      <path d="M438 232h-56v-32h17v-28h12v-30l11-23 11 23v30h12v28h17v32z" opacity="0.82" />
      <path d="M762 232h56v-32h-17v-28h-12v-30l-11-23-11 23v30h-12v28h-17v32z" opacity="0.82" />
      <path d="M566 236h68v-38h-19v-32h-14v-34l-13-27-13 27v34h-14v32h-19v38z" opacity="0.94" />
      <path d="M590 236h20v-44h-20z" opacity="0.55" />
      <path d="M514 236h-42v-24h11v-22h9v-23l8-17 8 17v23h9v22h11v24z" opacity="0.62" />
      <path d="M728 236h42v-24h-11v-22h-9v-23l-8-17-8 17v23h-9v22h-11v24z" opacity="0.62" />
      <path d="M240 252h-72v-10h25v-14h12v-14l10-18 10 18v14h12v14h25v10z" opacity="0.36" />
      <path d="M1032 252h-72v-10h25v-14h12v-14l10-18 10 18v14h12v14h25v10z" opacity="0.36" />
      <path d="M0 252h168v-8H0zM1032 252h168v-8h-168z" opacity="0.4" />
    </g>
  </svg>
</template>

<style scoped>
.angkor-silhouette {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: clamp(120px, 24vh, 260px);
  color: var(--gold-soft);
  opacity: 0.16;
  pointer-events: none;
  filter: drop-shadow(0 -12px 34px rgba(30, 5, 10, 0.22));
}
</style>
