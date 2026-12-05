import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { applicationDefault, cert, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

const ACTIONS = new Set(['grant', 'revoke', 'check'])
const action = ACTIONS.has(process.argv[2]) ? process.argv[2] : 'grant'

const readEnvFile = (file) => {
  const target = resolve(process.cwd(), file)
  if (!existsSync(target)) return {}

  const values = {}

  for (const line of readFileSync(target, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const separator = trimmed.indexOf('=')
    if (separator === -1) continue

    const key = trimmed.slice(0, separator).trim()
    let value = trimmed.slice(separator + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    values[key] = value
  }

  return values
}

const fileEnv = {
  ...readEnvFile('.env'),
  ...readEnvFile('.env.local'),
}

const getEnv = (key) => String(process.env[key] ?? fileEnv[key] ?? '').trim()

const approvedEmail = (getEnv('APPROVED_ADMIN_EMAIL') || getEnv('VITE_ADMIN_EMAIL')).toLowerCase()
const requestedEmail = getEnv('ADMIN_EMAIL').toLowerCase()
const email = requestedEmail || approvedEmail

if (!email) {
  console.error('Missing approved Admin email.')
  console.error(
    'Set APPROVED_ADMIN_EMAIL in .env/.env.local or run: ADMIN_EMAIL=you@example.com npm run admin:grant',
  )
  process.exit(1)
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error(`Invalid email address: ${email}`)
  process.exit(1)
}

if (action === 'grant' && approvedEmail && email !== approvedEmail) {
  console.error('Refusing to grant admin to an account that is not the approved Admin email.')
  console.error(`Approved: ${approvedEmail}`)
  console.error(`Requested: ${email}`)
  process.exit(1)
}

const expectedProjectId = getEnv('FIREBASE_PROJECT_ID') || getEnv('VITE_FIREBASE_PROJECT_ID')

const initializeAdminApp = () => {
  const serviceAccountPath = getEnv('FIREBASE_SERVICE_ACCOUNT')

  if (serviceAccountPath) {
    const fullPath = resolve(process.cwd(), serviceAccountPath)

    if (!existsSync(fullPath)) {
      throw new Error(`Service account file not found: ${fullPath}`)
    }

    const serviceAccount = JSON.parse(readFileSync(fullPath, 'utf8'))

    return initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.project_id,
    })
  }

  return initializeApp({
    credential: applicationDefault(),
    projectId: expectedProjectId || undefined,
  })
}

const findUser = async (auth) => {
  try {
    return await auth.getUserByEmail(email)
  } catch (error) {
    if (error?.code === 'auth/user-not-found') return null
    throw error
  }
}

const printAccess = (user) => {
  const claims = user.customClaims || {}

  console.log(`Email: ${user.email}`)
  console.log(`UID: ${user.uid}`)
  console.log(`Email verified: ${user.emailVerified ? 'yes' : 'no'}`)
  console.log(`Admin custom claim: ${claims.admin === true ? 'yes' : 'no'}`)
  console.log(`Custom claims: ${JSON.stringify(claims)}`)
}

const confirmGrant = async () => {
  if (getEnv('CONFIRM_ADMIN_GRANT').toUpperCase() === 'YES') return true

  if (!process.stdin.isTTY) {
    console.error(
      'Explicit confirmation is required. Re-run in an interactive terminal or set CONFIRM_ADMIN_GRANT=YES.',
    )
    return false
  }

  const prompt = createInterface({ input: process.stdin, output: process.stdout })

  try {
    const answer = await prompt.question(
      `Type the approved email (${email}) to confirm granting admin: `,
    )
    return answer.trim().toLowerCase() === email
  } finally {
    prompt.close()
  }
}

const main = async () => {
  const app = initializeAdminApp()
  const auth = getAuth(app)
  const actualProjectId = app.options.projectId

  console.log(`Firebase project: ${actualProjectId || '(from credentials)'}`)

  if (expectedProjectId && actualProjectId && expectedProjectId !== actualProjectId) {
    throw new Error(
      `Project mismatch: the frontend uses ${expectedProjectId} but credentials target ${actualProjectId}. No changes made.`,
    )
  }

  const user = await findUser(auth)

  if (action === 'check') {
    if (!user) {
      console.log(`No Firebase Auth user exists for ${email}.`)
      return
    }

    printAccess(user)
    return
  }

  if (action === 'revoke') {
    if (!user) {
      console.log(`No Firebase Auth user exists for ${email}. Nothing to revoke.`)
      return
    }

    const claims = { ...(user.customClaims || {}) }
    delete claims.admin

    await auth.setCustomUserClaims(user.uid, claims)

    const updated = await auth.getUser(user.uid)

    console.log(`Revoked the Admin custom claim for ${email}.`)
    console.log(`UID: ${updated.uid}`)
    console.log(`Admin custom claim: ${updated.customClaims?.admin === true ? 'yes' : 'no'}`)
    console.log('The user must refresh their ID token to lose access.')
    return
  }

  if (!user) {
    console.error(`No Firebase Authentication user exists for ${email}.`)
    console.error('Create and verify this account through the normal login flow first.')
    console.error('This provisioning script never creates users and never grants unverified accounts.')
    process.exit(1)
  }

  if (!user.emailVerified) {
    console.error(`The Firebase Authentication email for ${email} is not verified.`)
    console.error('Verify the email in the app first. No Admin claim was granted.')
    process.exit(1)
  }

  console.log(`Target email: ${user.email}`)
  console.log(`Target UID: ${user.uid}`)
  console.log('Email verified: yes')

  const confirmed = await confirmGrant()

  if (!confirmed) {
    console.error('Confirmation did not match. No changes were made.')
    process.exit(1)
  }

  await auth.setCustomUserClaims(user.uid, {
    ...(user.customClaims || {}),
    admin: true,
  })

  const updated = await auth.getUser(user.uid)

  if (updated.customClaims?.admin !== true) {
    console.error('Verification failed: the admin custom claim was not applied. No success reported.')
    process.exit(1)
  }

  console.log('')
  console.log(`Verified: Admin custom claim granted to ${updated.email}.`)
  printAccess(updated)
  console.log('')
  console.log('Next steps:')
  console.log('1. Deploy Firestore rules: npx firebase-tools deploy --only firestore:rules')
  console.log('2. Sign out and sign in again, or click "Refresh admin access" in the app.')
  console.log(`3. Re-check the claim any time: ADMIN_EMAIL="${email}" npm run admin:check`)
}

main().catch((error) => {
  console.error(error?.message || error)
  process.exit(1)
})
