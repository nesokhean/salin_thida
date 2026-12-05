# Firebase Admin Setup

This project has one approved Admin account. Admin access requires both:

1. A verified Firebase Authentication email/password user.
2. The custom claim `admin == true` on that user, set only by the trusted Firebase Admin SDK provisioning script for the explicitly approved email.

The Vue route guard is only a user-interface convenience. Firestore Security Rules are the real access control.

## 1. Create the Firebase project

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create a project.
3. Add a **Web app** to the project.
4. Copy the Firebase web config values.
5. In **Authentication > Sign-in method**, enable **Email/Password**.

## 2. Create `.env.local`

Copy the example file:

```bash
cp .env.example .env.local
```

Fill in the Web app config:

```dotenv
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

Add the server-only provisioning values as well. These are not exposed to the
browser because they do not start with `VITE_`:

```dotenv
APPROVED_ADMIN_EMAIL=you@example.com
FIREBASE_SERVICE_ACCOUNT=./secrets/service-account.json
```

`APPROVED_ADMIN_EMAIL` is the single approved Admin email. The frontend never
trusts an email address for authorization; it only trusts the `admin` custom
claim set by the server.

Restart Vite after changing `.env.local`. If the dev server is already running on port 4000, stop and restart it.

## 3. Firestore rules use the custom claim

You do not need to edit an email address inside `firestore.rules`. Admin access
is enforced as:

```js
function isAdmin() {
  return isVerified() && request.auth.token.admin == true;
}
```

The `admin` claim can only be set with the Firebase Admin SDK from a trusted
server, so browsers and public visitors cannot grant it to themselves.

## 4. Create the service-account key for admin setup

1. In Firebase Console, open **Project settings > Service accounts**.
2. Generate a new private key.
3. Save the JSON file outside source control, for example:

```text
secrets/service-account.json
```

This file is a server secret. Never paste its contents into the Vue app, `src/`, `.env.local`, Vercel frontend variables, or a public repository. Only the file path belongs in `.env.local`. `.gitignore` already ignores `service-account*.json`.

## 5. Grant the claim to an existing verified Admin

The Admin account must already exist in Firebase Authentication and its email
must already be verified. The script never creates users and never grants an
unverified account.

Run one of the following from the project root. `ADMIN_EMAIL` must match
`APPROVED_ADMIN_EMAIL`; the script refuses any other account.

Using a service-account file:

```bash
ADMIN_EMAIL="you@example.com" \
APPROVED_ADMIN_EMAIL="you@example.com" \
FIREBASE_SERVICE_ACCOUNT="./secrets/service-account.json" \
npm run admin:grant
```

Or using Google Application Default Credentials:

```bash
gcloud auth application-default login
ADMIN_EMAIL="you@example.com" \
APPROVED_ADMIN_EMAIL="you@example.com" \
FIREBASE_PROJECT_ID="your-firebase-project-id" \
npm run admin:grant
```

The script asks you to type the exact approved email before changing anything.
For non-interactive use only, set `CONFIRM_ADMIN_GRANT=YES`.

The script:

- Targets only the approved email and refuses any other address.
- Requires the Firebase Auth user to already exist.
- Requires `emailVerified` to be `true`.
- Requires explicit confirmation before granting.
- Sets the custom claim `{ admin: true }` using the Firebase Admin SDK.
- Preserves any other existing custom claims.
- Re-reads the user and verifies the claim before reporting success.

It is a local CLI, not an HTTP endpoint, so public users cannot call it. Never
deploy this script or the service-account key to the browser or public hosting.

Check the claim at any time:

```bash
ADMIN_EMAIL="you@example.com" npm run admin:check
```

## 6. Deploy Firestore rules

Create the local Firebase project mapping:

```bash
cp .firebaserc.example .firebaserc
```

Edit `.firebaserc` and replace `your-firebase-project-id` with the real project ID.

Deploy the rules:

```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules
```

If you also want Firebase Hosting:

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## 7. Verify the Admin email and sign in

1. Open `/admin/login`.
2. Enter the Admin email and password.
3. The login page can resend the verification email if needed.
4. Verify the email from the Firebase message.
5. Sign out and sign in again so Firebase loads the new custom claim and verified state.
6. Confirm `/admin/dashboard` opens.

The custom claim is not visible to an already-issued session until the token refreshes. Signing in again is the simplest way to refresh it.

## 8. Test access control

Confirm all of these:

- `/admin/dashboard` without sign-in redirects to `/admin/login`.
- A normal Auth user cannot open the dashboard.
- A normal Auth user cannot read or write Firestore Admin data.
- The approved Admin can read and write the dashboard data.
- A guest can open `/` and a personalized `/invitation?to=...&id=...` link.
- A guest can submit RSVP and wishes.
- Guests cannot read `guests/{id}` or the RSVP list.
- Guest RSVP fields are validated by Firestore rules.
- No secret key or `.env.local` is committed.

You can test Firestore rules with the Firebase Console Rules Playground, but also test with real authenticated Admin and non-Admin sessions.

## 9. Change or revoke the Admin

To change the Admin:

1. Make sure the new email already has a verified Firebase Authentication account.
2. Update `APPROVED_ADMIN_EMAIL` in `.env.local` to the new email.
3. Run `npm run admin:grant` with the new email and confirm the prompt.
4. Revoke the old Admin's claim with `npm run admin:revoke`.
5. Have the new Admin sign out and sign in again, or use “Refresh admin access”.

Revoke a claim:

```bash
ADMIN_EMAIL="old-admin@example.com" \
FIREBASE_SERVICE_ACCOUNT="./secrets/service-account.json" \
npm run admin:revoke
```

Because rules check only the custom claim, revoking the claim removes access
after the user's ID token is refreshed. To remove the Auth account completely,
delete it in Firebase Console under **Authentication > Users** as well.

## Troubleshooting

- **Admin still redirected after sign-in:** verify the email, run `npm run admin:check`, then sign out and sign in again or use “Refresh admin access”.
- **`Firebase is not configured`:** `.env.local` is missing values or Vite was not restarted.
- **Permission denied in Firestore:** check that rules were deployed, `email_verified` is true, and the custom claim is `admin: true`. Run `npm run admin:check`.
- **Guest RSVP/wishes are only in one browser:** Firebase is not configured, so the app is using its local fallback.
- **No Admin login at `/admin`:** `/admin` intentionally redirects to `/admin/login` when unauthorized.

## Security notes

- Never expose the service-account JSON in frontend code.
- Never commit `.env.local` or service-account keys.
- Do not add public registration for the Admin.
- The `admin: true` custom claim is the only authorization source; it is set only by the trusted Admin SDK script.
- Public visitors can read only the wedding content and wishes; the guest list and RSVP list are Admin-only.
- The old local Admin dashboard is not used by routes. Existing local guests can be imported from the guests panel after Firebase is configured.
