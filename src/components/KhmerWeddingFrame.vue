<script setup>
const corners = ['tl', 'tr', 'br', 'bl']
const outerPetalAngles = [0, 45, 90, 135, 180, 225, 270, 315]
const innerPetalAngles = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]
</script>

<template>
  <div class="khmer-frame" aria-hidden="true">
    <span class="khmer-frame__border khmer-frame__border--outer"></span>
    <span class="khmer-frame__border khmer-frame__border--inner"></span>

    <div
      v-for="corner in corners"
      :key="corner"
      class="khmer-corner"
      :class="`khmer-corner--${corner}`"
    >
      <svg class="khmer-corner__svg" viewBox="0 0 200 200" fill="none" focusable="false">
        <!-- Kbach vines flowing along the top edge -->
        <path
          class="vine"
          d="M78 46C94 46 100 26 120 24C138 22 150 30 146 40C143 48 132 47 133 39C134 33 141 33 145 37"
        />
        <path class="vine vine--tip" d="M150 26C162 24 172 28 181 36" />
        <path class="leaf" d="M123 22C128 10 144 8 152 18C143 27 130 28 123 22Z" />
        <path class="leaf" d="M150 24C158 16 170 18 176 28C166 34 155 32 150 24Z" />

        <!-- Kbach vines flowing along the left edge (mirrored) -->
        <path
          class="vine"
          d="M46 78C46 94 26 100 24 120C22 138 30 150 40 146C48 143 47 132 39 133C33 134 33 141 37 145"
        />
        <path class="vine vine--tip" d="M26 150C24 162 28 172 36 181" />
        <path class="leaf" d="M22 123C10 128 8 144 18 152C27 143 28 130 22 123Z" />
        <path class="leaf" d="M24 150C16 158 18 170 28 176C34 166 32 155 24 150Z" />

        <!-- Temple-inspired stepped finial tucked into the corner -->
        <g class="spire" transform="translate(16 16) rotate(-45) scale(0.8)">
          <path class="spire__spine" d="M0 -18L0 -6" />
          <path d="M-6 -6L0 -10L6 -6" />
          <path d="M-8 0L0 -5L8 0" />
          <path d="M-10 5L0 1L10 5" />
          <path class="spire__base" d="M-11 8L11 8" />
        </g>

        <!-- Lotus rosette nestled into the corner -->
        <g class="lotus" transform="translate(56 56)">
          <g class="lotus-outer">
            <path
              v-for="angle in outerPetalAngles"
              :key="`outer-${angle}`"
              :transform="`rotate(${angle})`"
              d="M0 -7C-11 -17 -11 -33 0 -47C11 -33 11 -17 0 -7Z"
            />
          </g>
          <g class="lotus-inner">
            <path
              v-for="angle in innerPetalAngles"
              :key="`inner-${angle}`"
              :transform="`rotate(${angle})`"
              d="M0 -6C-8 -13 -8 -25 0 -36C8 -25 8 -13 0 -6Z"
            />
          </g>
          <circle class="lotus-core" r="7" />
          <circle class="lotus-core-dot" r="2.6" />
        </g>

        <!-- Small champagne beads echoing the border line -->
        <circle class="bead" cx="100" cy="24" r="2.2" />
        <circle class="bead bead--sm" cx="168" cy="31" r="1.7" />
        <circle class="bead bead--sm" cx="24" cy="100" r="2.2" />
        <circle class="bead bead--sm" cx="31" cy="168" r="1.7" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.khmer-frame {
  --frame-gold: #e7d6ac;
  --frame-gold-deep: #b8944e;
  --frame-line: rgba(228, 210, 169, 0.52);
  --frame-line-inner: rgba(169, 130, 60, 0.26);
  --frame-inset: clamp(9px, 1.4vw, 16px);
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  color: var(--frame-gold);
  pointer-events: none;
}

.khmer-frame__border {
  position: absolute;
  border: 1px solid var(--frame-line);
  border-radius: 3px;
  pointer-events: none;
}

.khmer-frame__border--outer {
  inset: var(--frame-inset);
  box-shadow: inset 0 0 22px rgba(228, 210, 169, 0.06);
  animation: frame-line-glow 6.5s ease-in-out infinite;
}

.khmer-frame__border--inner {
  inset: calc(var(--frame-inset) + 6px);
  border-color: var(--frame-line-inner);
}

.khmer-corner {
  position: absolute;
  width: clamp(96px, 15vw, 168px);
  aspect-ratio: 1 / 1;
  pointer-events: none;
}

.khmer-corner--tl {
  top: 0;
  left: 0;
}

.khmer-corner--tr {
  top: 0;
  right: 0;
}

.khmer-corner--br {
  right: 0;
  bottom: 0;
}

.khmer-corner--bl {
  bottom: 0;
  left: 0;
}

.khmer-corner--tr .khmer-corner__svg {
  transform: rotate(90deg);
}

.khmer-corner--br .khmer-corner__svg {
  transform: rotate(180deg);
}

.khmer-corner--bl .khmer-corner__svg {
  transform: rotate(270deg);
}

.khmer-corner__svg {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: 50% 50%;
  opacity: 0.9;
  filter: drop-shadow(0 0 7px rgba(228, 210, 169, 0.2));
  animation: frame-corner-glow 7.5s ease-in-out infinite;
}

.khmer-corner--tr .khmer-corner__svg {
  animation-delay: 0.9s;
}

.khmer-corner--br .khmer-corner__svg {
  animation-delay: 1.8s;
}

.khmer-corner--bl .khmer-corner__svg {
  animation-delay: 2.7s;
}

.khmer-corner__svg .vine,
.khmer-corner__svg .lotus path,
.khmer-corner__svg .lotus-core {
  stroke: var(--frame-gold);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.khmer-corner__svg .vine {
  stroke: var(--frame-gold-deep);
  stroke-width: 1.35;
  opacity: 0.92;
}

.khmer-corner__svg .vine--tip {
  stroke: var(--frame-gold);
  opacity: 0.7;
}

.khmer-corner__svg .lotus-outer path {
  fill: rgba(228, 210, 169, 0.05);
}

.khmer-corner__svg .lotus-inner path {
  stroke: var(--frame-gold-deep);
  stroke-width: 1.05;
  opacity: 0.85;
}

.khmer-corner__svg .lotus-core {
  fill: rgba(169, 130, 60, 0.16);
}

.khmer-corner__svg .lotus-core-dot {
  fill: var(--frame-gold);
}

.khmer-corner__svg .leaf {
  fill: var(--frame-gold-deep);
  opacity: 0.3;
}

.khmer-corner__svg .spire path {
  stroke: var(--frame-gold);
  stroke-width: 1.15;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.72;
}

.khmer-corner__svg .spire .spire__spine {
  stroke: var(--frame-gold-deep);
  stroke-width: 1.3;
  opacity: 0.9;
}

.khmer-corner__svg .spire .spire__base {
  stroke: var(--frame-gold-deep);
  opacity: 0.85;
}

.khmer-corner__svg .bead {
  fill: var(--frame-gold);
  opacity: 0.7;
}

.khmer-corner__svg .bead--sm {
  opacity: 0.5;
}

@keyframes frame-line-glow {
  0%,
  100% {
    opacity: 0.68;
  }

  50% {
    opacity: 1;
  }
}

@keyframes frame-corner-glow {
  0%,
  100% {
    opacity: 0.86;
    filter: drop-shadow(0 0 6px rgba(228, 210, 169, 0.16));
  }

  50% {
    opacity: 1;
    filter: drop-shadow(0 0 11px rgba(228, 210, 169, 0.32));
  }
}

@media (max-width: 575.98px) {
  .khmer-frame {
    --frame-inset: 7px;
  }

  .khmer-corner {
    width: clamp(70px, 20vw, 104px);
  }

  .khmer-corner__svg {
    opacity: 0.82;
    filter: drop-shadow(0 0 5px rgba(228, 210, 169, 0.14));
  }
}

@media (prefers-reduced-motion: reduce) {
  .khmer-frame__border--outer,
  .khmer-corner__svg {
    animation: none;
  }
}
</style>
