<script setup>
import { computed } from 'vue'
import { statusMeta } from '../../utils/guests'

const props = defineProps({
  status: { type: String, default: 'pending' },
})

const meta = computed(() => statusMeta[props.status] || statusMeta.pending)
</script>

<template>
  <span class="status-badge" :class="`status-badge--${status}`">
    <i class="bi" :class="meta.icon" aria-hidden="true"></i>
    <span>{{ meta.label }}</span>
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.34rem 0.7rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.status-badge i {
  font-size: 0.75rem;
}

.status-badge--pending {
  border-color: rgba(169, 130, 60, 0.25);
  background: rgba(243, 234, 217, 0.7);
  color: #8a6a2f;
}

.status-badge--opened {
  border-color: rgba(58, 110, 160, 0.22);
  background: rgba(224, 238, 250, 0.7);
  color: #2f6391;
}

.status-badge--confirmed {
  border-color: rgba(46, 120, 82, 0.24);
  background: rgba(226, 244, 233, 0.8);
  color: #276d4b;
}

.status-badge--declined {
  border-color: rgba(147, 52, 68, 0.2);
  background: rgba(249, 230, 232, 0.8);
  color: #9b3245;
}
</style>
