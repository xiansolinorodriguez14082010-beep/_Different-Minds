# Supabase setup — Different Minds accounts

This update adds the account interface and the client-side Supabase Auth integration. Accounts will **not work** until the project is configured.

## Before enabling sign-ups

Different Minds is intended to be used by teenagers as well as adults. Do not collect real account data or publish sign-up as active until a trusted adult has helped review the privacy notice, age-appropriate consent requirements, data retention/deletion process, security settings and support contact. The current community rooms are still previews; this update does not open live chat, messaging, uploads or private groups.

## 1. Create a Supabase project

1. Create a project in Supabase with an adult helping manage the service and its billing/security settings.
2. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy anon public key).
3. Do not copy or expose the `service_role` key. It must never be placed in GitHub Pages or any browser JavaScript.
4. Open the Supabase SQL Editor and run all of `supabase-schema.sql`.
5. In **Authentication → URL Configuration**, add the exact GitHub Pages site URL to the allowed Site URL / Redirect URLs. Also add the local development URL if needed.
6. Configure email confirmation and a suitable email provider before public use.

## 2. Add the public browser configuration

Open `supabase-config.js` and replace only these two placeholders:

- `YOUR_SUPABASE_PROJECT_URL`
- `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY`

The publishable/anon key is designed for browser use when Row Level Security is enabled. Never put a secret or service-role key here.

## 3. Upload the complete folder

Keep these files together in the same GitHub Pages folder:

- `index.html`
- `chat.html`
- `styles.css`
- `script.js`
- `chat.js`
- `auth.js`
- `supabase-config.js`
- `supabase-schema.sql` (setup reference; not loaded by the website)

## 4. Test before public release

Use a test account and verify:

- Sign-up with a username and with the username field blank.
- Email confirmation and sign-in/sign-out.
- Profile editing and avatar selection.
- Saving/removing each topic from Favorites.
- Language selection on both the homepage and room page.
- Unauthenticated visitors are stopped at the room-page gate.
- Authenticated visitors can see the room preview, which still has no live messages.
- A user cannot read or edit another user's profile or favorites.

## Current limitations

- This is email/password authentication only; no sign-in with X, Google or other social provider is configured.
- There is no live community chat, posting, direct messaging, image upload, reporting, blocking or moderation backend.
- Account deletion is not exposed as a client-side button. Secure deletion needs a trusted server-side process and a documented deletion policy; never implement it with a service-role key in the browser.
- The current account data is limited to auth email, username, preset avatar, preferred language and saved topic IDs.
- Supabase Auth and database services may process personal data. Publish an accurate privacy notice and obtain appropriate adult/legal review before enabling real registrations.

## Avatar Studio note
The Avatar Studio saves a compact illustrated-avatar descriptor in the existing `profiles.avatar` text field. It does not upload photos or require a new table. Existing preset emoji avatars continue to display. The Studio is available from My profile after a user is signed in and the Supabase profile table is configured.

The chat page in this update is still a visual prototype with fictional sample messages and a disabled composer. Do not enable public messaging or private groups until the safeguarding and moderation requirements above have been implemented and independently reviewed with a trusted adult.
