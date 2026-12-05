import {
  adminDashboardPath,
  adminLoginPath,
  isAdminDashboardRoute,
  isAdminLoginRoute,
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

  if (isAdminLoginRoute(path)) {
    return auth.isAdmin
      ? { area: 'redirect', redirect: adminDashboardPath }
      : { area: 'login' }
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

  return {
    area: 'redirect',
    redirect: auth.isAdmin ? adminDashboardPath : adminLoginPath,
    reason: auth.isAdmin ? undefined : deniedReason(auth),
  }
}
