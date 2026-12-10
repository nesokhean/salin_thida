import { ref } from 'vue'

const baseNoSlash = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

export const homePath = baseNoSlash || '/'
export const guestInvitationPath =
  `${baseNoSlash}/invitation`.replace(/\/{2,}/g, '/') || '/invitation'
export const presentationPath =
  `${baseNoSlash}/presentation`.replace(/\/{2,}/g, '/') || '/presentation'
export const adminPath = `${baseNoSlash}/admin`.replace(/\/{2,}/g, '/') || '/admin'
export const adminLoginPath = `${adminPath}/login`
export const adminDashboardPath = `${adminPath}/dashboard`

const readPath = () => {
  const { pathname, hash } = window.location
  if (hash.startsWith('#/')) return hash.slice(1)
  return pathname
}

const normalizePath = (path = '') => {
  const clean = String(path).split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean || '/'
}

export const currentPath = ref(readPath())

export const isAdminRoute = (path = currentPath.value) => {
  const clean = normalizePath(path).toLowerCase()
  return clean === adminPath.toLowerCase() || clean.startsWith(`${adminPath.toLowerCase()}/`)
}

export const isAdminLoginRoute = (path = currentPath.value) =>
  normalizePath(path).toLowerCase() === adminLoginPath.toLowerCase()

export const isAdminRootRoute = (path = currentPath.value) =>
  normalizePath(path).toLowerCase() === adminPath.toLowerCase()

export const isAdminDashboardRoute = (path = currentPath.value) => {
  const clean = normalizePath(path).toLowerCase()
  return clean === adminDashboardPath.toLowerCase() || clean === adminPath.toLowerCase()
}

export const isHomeRoute = (path = currentPath.value) => {
  const clean = normalizePath(path).toLowerCase()
  const home = normalizePath(homePath).toLowerCase()
  return clean === home || clean === '/' || clean === '/index.html'
}

export const isGuestInvitationRoute = (path = currentPath.value) =>
  normalizePath(path).toLowerCase() === guestInvitationPath.toLowerCase()

export const isPresentationRoute = (path = currentPath.value) =>
  normalizePath(path).toLowerCase() === presentationPath.toLowerCase()

export const isGuestRoute = (path = currentPath.value) =>
  isHomeRoute(path) || isGuestInvitationRoute(path)

const withBase = (path) => {
  if (!path || path === '/') return homePath
  if (path.startsWith('#')) return path

  if (baseNoSlash && (path === baseNoSlash || path.startsWith(`${baseNoSlash}/`))) {
    return path
  }

  return `${baseNoSlash}/${path.replace(/^\/+/, '')}`.replace(/\/{2,}/g, '/')
}

export const navigateTo = (path, { replace = false } = {}) => {
  const target = withBase(path)

  if (target.startsWith('#')) {
    window.location.hash = target
    return
  }

  const current = `${window.location.pathname}${window.location.search}`
  if (current === target) return

  if (replace) {
    window.history.replaceState({}, '', target)
  } else {
    window.history.pushState({}, '', target)
  }

  currentPath.value = readPath()
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

const syncPath = () => {
  currentPath.value = readPath()
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', syncPath)
  window.addEventListener('hashchange', syncPath)
}
