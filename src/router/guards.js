import {
  adminDashboardPath,
  adminLoginPath,
  isAdminDashboardRoute,
  isAdminLoginRoute,
  isAdminRootRoute,
  isAdminRoute,
} from './index'

const deniedReason = (auth) => {
  if (!auth?.user) return 'SIGN_IN_REQUIRED'
  if (!auth.emailVerified) return 'EMAIL_NOT_VERIFIED'
  return 'NOT_AUTHORIZED'
}

export const getAdminGuardDecision = (path, auth) => {
  if (!isAdminRoute(path)) {
    return { area: 'guest' }
  }

  if (!auth?.ready) {
    return { area: 'loading' }
  }

  if (isAdminLoginRoute(path) || (isAdminRootRoute(path) && !auth.isAdmin)) {
    return auth.isAdmin
      ? { area: 'redirect', redirect: adminDashboardPath }
      : { area: 'login', reason: auth.user ? deniedReason(auth) : undefined }
  }

  if (isAdminDashboardRoute(path)) {
    return auth.isAdmin
      ? { area: 'dashboard' }
      : {
          area: 'redirect',
          redirect: adminLoginPath,
          reason: deniedReason(auth),
        }
  }

  return { area: 'not-found' }
}
