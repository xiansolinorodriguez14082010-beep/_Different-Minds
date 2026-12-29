# Supabase setup — Different Minds accounts and moderated chat

Different Minds is intended to be used by teenagers as well as adults. Keep the chat as a **small, adult-moderated pilot** until a trusted adult has reviewed privacy, age-appropriate consent, data retention/deletion, community rules and an incident-response plan. Do not open public registration or public chat without that review.

## 1. Configure Supabase

1. Have a trusted adult help manage the Supabase project and its security settings.
2. In **Project Settings → API**, copy the Project URL and the public publishable key (or legacy anon public key).
3. Never copy a `service_role` or secret key into this website or GitHub Pages.
4. Open **SQL Editor** and run the complete `supabase-schema.sql` file. It creates the profile/favorites tables plus the moderated chat and reporting tables. It is safe to run again after later schema updates.
5. In **Authentication → URL Configuration**, add the exact GitHub Pages URL as the allowed Site URL / Redirect URL.
6. Set up email confirmation and a suitable email provider before allowing real account registrations.

## 2. Browser configuration

The file `supabase-config.js` contains the project URL and public publishable/anon key. These two values are intended to be used in the browser. Do not put secret keys, passwords or service-role credentials in any website file.

## 3. Add a trusted adult moderator

The chat does not let ordinary members approve their own posts. The protected `public.chat_moderators` table is not readable or writable from the website.

A trusted adult who is responsible for moderation must:
1. Create and confirm their own account.
2. In Supabase **Authentication → Users**, find that adult account and copy its user ID.
3. In the Supabase SQL Editor, run the following query, replacing the placeholder with that adult account's UUID:

```sql
insert into public.chat_moderators (user_id)
values ('TRUSTED_ADULT_USER_UUID')
on conflict (user_id) do nothing;
```

Only add people who have explicitly agreed to moderate and understand the safeguarding responsibilities. Do not add ordinary member accounts or give all users moderator status. To remove a moderator, the project owner can delete that UUID from `public.chat_moderators`.

The moderator signs in again and opens any room page. The moderation queue will then appear. Moderator permissions are checked by a database function and cannot be granted by changing a normal profile or browser setting.

## 4. How the moderated chat works

- Members must be signed in to view room pages and submit posts.
- Posts are text-only, limited to 700 characters and limited to three submissions per minute per account.
- Links and email addresses are rejected by the database trigger.
- Every new post is saved as `pending`. Only its author and trusted moderators can see it until approved.
- A moderator can approve or reject pending posts. Approved posts appear in that room and language.
- Members can report another member's approved post. Reports appear in the moderator queue.
- There are no private messages, private groups, file uploads or live push notifications. Use the Refresh button to load newer posts.

For testing, use accounts with no personal details in their usernames or messages. Ask a trusted adult to review test posts before approving them. Never post addresses, phone numbers, school details, passwords, private contact details or links.

## 5. Test before any wider use

With a trusted adult helping:
- Test sign-up, email confirmation, sign-in and sign-out.
- Submit a post and confirm it remains pending for other users.
- Approve one harmless test post from the moderator queue and confirm it becomes visible.
- Reject another test post and confirm it does not become public.
- Submit a report and confirm it appears in the moderator queue.
- Confirm that one member cannot see another member's pending posts or approve posts.
- Confirm that a normal member cannot grant themselves moderator access.
- Check every room and language on desktop and mobile.

## Current limitations — not ready for unrestricted public launch

- This is a moderated posting pilot, not an instant live chat. New messages need adult approval; users must refresh to see newer approved messages.
- There is no direct messaging, blocking, attachments, automatic age verification or around-the-clock moderation.
- Reports do not replace active moderator coverage or a clear incident-response process.
- Account deletion and a full data-retention workflow still need a secure server-side process.
- The site has not been tested against a live Supabase project in this editing session. The SQL must be run in the correct project before the chat can connect.
- Do not use real personal information when testing. Publish an accurate privacy notice and obtain appropriate adult review before collecting real user data.

## Files

Keep `index.html`, `chat.html`, `styles.css`, `script.js`, `chat.js`, `auth.js`, `supabase-config.js` and `supabase-schema.sql` together in the GitHub Pages folder. The SQL file is a setup script; the website does not load it automatically.
