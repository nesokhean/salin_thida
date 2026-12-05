<script setup>
import ShareMenu from './ShareMenu.vue'
import StatusBadge from './StatusBadge.vue'
import { buildInvitationLink } from '../../utils/guests'
import { copyText } from '../../utils/share'

defineProps({
  guests: { type: Array, default: () => [] },
  filtered: { type: Boolean, default: false },
})

const emit = defineEmits(['edit', 'delete', 'notify'])

const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || '❤'

const linkFor = (guest) => buildInvitationLink(guest)

const shortLink = (guest) => {
  try {
    const url = new URL(linkFor(guest))
    return `${url.host}${url.pathname}?to=${url.searchParams.get('to')}`
  } catch {
    return linkFor(guest)
  }
}

const copyLink = async (guest) => {
  const copied = await copyText(linkFor(guest))
  emit(
    'notify',
    copied
      ? `Invitation link for ${guest.name} copied.`
      : 'Could not copy the link. Please copy it manually.',
  )
}
</script>

<template>
  <div class="guest-table-wrap">
    <table v-if="guests.length" class="guest-table">
      <thead>
        <tr>
          <th scope="col">Guest Name</th>
          <th scope="col">Invitation Link</th>
          <th scope="col">Status</th>
          <th scope="col" class="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="guest in guests" :key="guest.id">
          <td data-label="Guest">
            <div class="guest-cell">
              <span class="guest-avatar">{{ initials(guest.name) }}</span>
              <div class="guest-cell__text">
                <strong>{{ guest.name }}</strong>
                <small>{{ guest.phone || 'No phone number' }}</small>
              </div>
            </div>
          </td>

          <td data-label="Link">
            <a
              class="guest-link"
              :href="linkFor(guest)"
              target="_blank"
              rel="noopener"
              :title="linkFor(guest)"
            >
              <i class="bi bi-link-45deg" aria-hidden="true"></i>
              <span>{{ shortLink(guest) }}</span>
            </a>
          </td>

          <td data-label="Status">
            <StatusBadge :status="guest.status" />
          </td>

          <td data-label="Actions">
            <div class="row-actions">
              <button
                type="button"
                class="action-btn"
                :aria-label="`Copy invitation link for ${guest.name}`"
                title="Copy link"
                @click="copyLink(guest)"
              >
                <i class="bi bi-clipboard" aria-hidden="true"></i>
              </button>

              <ShareMenu :guest="guest" @notify="emit('notify', $event)" />

              <button
                type="button"
                class="action-btn"
                :aria-label="`Edit ${guest.name}`"
                title="Edit guest"
                @click="emit('edit', guest)"
              >
                <i class="bi bi-pencil" aria-hidden="true"></i>
              </button>

              <button
                type="button"
                class="action-btn action-btn--danger"
                :aria-label="`Delete ${guest.name}`"
                title="Delete guest"
                @click="emit('delete', guest)"
              >
                <i class="bi bi-trash3" aria-hidden="true"></i>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-else class="guest-empty">
      <span class="guest-empty__icon"><i class="bi bi-person-plus"></i></span>
      <h3>No guests found</h3>
      <p v-if="filtered">Try a different search or status filter.</p>
      <p v-else>Add your first guest to create a personalized invitation link.</p>
    </div>
  </div>
</template>

<style scoped>
.guest-table-wrap {
  width: 100%;
}

.guest-table {
  width: 100%;
  border-collapse: collapse;
}

.guest-table th {
  padding: 0.85rem 0.9rem;
  border-bottom: 1px solid rgba(169, 130, 60, 0.2);
  font-family: var(--font-sans);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-align: left;
  color: #a9823c;
}

.guest-table td {
  padding: 1rem 0.9rem;
  border-bottom: 1px solid rgba(169, 130, 60, 0.14);
  font-size: 0.85rem;
  vertical-align: middle;
}

.guest-table tbody tr {
  transition: background 0.2s ease;
}

.guest-table tbody tr:hover {
  background: rgba(243, 234, 217, 0.3);
}

.guest-cell {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.guest-avatar {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(169, 130, 60, 0.35);
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #fffdf9, #efe2ca);
  color: #5c1c2b;
  font-family: var(--font-serif);
  font-size: 0.85rem;
  font-weight: 600;
}

.guest-cell__text {
  display: grid;
  gap: 0.05rem;
  min-width: 0;
}

.guest-cell__text strong {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: #3e1019;
  overflow-wrap: anywhere;
}

.guest-cell__text small {
  font-size: 0.68rem;
  color: #8a776b;
}

.guest-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  max-width: 260px;
  color: #7a5c2c;
  font-size: 0.74rem;
  text-decoration: none;
}

.guest-link i {
  flex: 0 0 auto;
  font-size: 0.85rem;
}

.guest-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.guest-link:hover,
.guest-link:focus-visible {
  color: #5c1c2b;
  text-decoration: underline;
  outline: none;
}

.row-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.35rem;
}

.action-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(169, 130, 60, 0.28);
  border-radius: 10px;
  background: #fffdf8;
  color: #7c5d2b;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.action-btn:hover,
.action-btn:focus-visible {
  border-color: rgba(169, 130, 60, 0.6);
  background: #f8efdc;
  color: #5c1c2b;
  outline: none;
  transform: translateY(-1px);
}

.action-btn--danger:hover,
.action-btn--danger:focus-visible {
  border-color: rgba(147, 52, 68, 0.35);
  background: #fbeaec;
  color: #9b3245;
}

.guest-empty {
  display: grid;
  justify-items: center;
  padding: 3.2rem 1rem;
  text-align: center;
}

.guest-empty__icon {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  margin-bottom: 1rem;
  border: 1px solid rgba(169, 130, 60, 0.3);
  border-radius: 50%;
  background: radial-gradient(circle at 32% 26%, #fffdf9, #efe2ca);
  color: #5c1c2b;
  font-size: 1.4rem;
}

.guest-empty h3 {
  margin: 0 0 0.35rem;
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: #3e1019;
}

.guest-empty p {
  margin: 0;
  max-width: 320px;
  font-size: 0.8rem;
  line-height: 1.7;
  color: #8a776b;
}

@media (max-width: 900px) {
  .guest-table,
  .guest-table tbody,
  .guest-table tr,
  .guest-table td {
    display: block;
    width: 100%;
  }

  .guest-table thead {
    display: none;
  }

  .guest-table tbody {
    display: grid;
    gap: 0.8rem;
  }

  .guest-table tbody tr {
    padding: 0.9rem 1rem;
    border: 1px solid rgba(169, 130, 60, 0.2);
    border-radius: 14px;
    background: #fffdf9;
  }

  .guest-table td {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.45rem 0;
    border: 0;
  }

  .guest-table td::before {
    content: attr(data-label);
    flex: 0 0 84px;
    font-family: var(--font-sans);
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #a9823c;
  }

  .guest-cell,
  .guest-link {
    flex: 1;
    justify-content: flex-end;
    text-align: right;
  }

  .guest-link span {
    max-width: 180px;
  }

  .row-actions {
    flex: 1;
  }
}
</style>
