# Different Minds — multilingual prototype update

## Homepage order
The homepage now follows the agreed mixed introduction: a short hero introduction, neurodivergence learning cards, Community/Chat preview, self-exploration, everyday-life explanations, resources and About.

## Languages
The interface includes English, Spanish, French, Hindi and Arabic. The language selector is persistent across the homepage and room pages. The language change covers navigation, topic cards, explanatory topic panels, room previews, reflection questions, answer choices, dynamic reflection results, everyday-life examples, safety notices and footer text. Arabic uses right-to-left page direction.

Translations are carefully drafted but should still be reviewed by fluent native speakers before public launch, especially Hindi and Arabic terminology for neurodevelopmental conditions. Some resource organisations' proper names remain in their official form; their descriptions are translated.

## Community status

The room pages now support a **moderated posting pilot** backed by Supabase. Signed-in members can submit short text posts to one of five rooms and one of five language spaces. New posts are private to the author until a trusted adult moderator approves them. Members can report approved posts. There are no direct messages, private groups, file uploads, links or public member profiles. A refresh button loads new posts; live push notifications are not configured.

The database enforces pending approval, author identity, row-level access rules and a basic posting limit. Keep the pilot limited to people who have been told how moderation works. Do not open it to the public until a trusted adult has agreed to provide active moderation and a full safeguarding/privacy review is complete.

## Self-exploration
The 14-question reflection is original educational content, not a validated screening or diagnostic tool. It cannot identify, confirm or rule out ADHD, autism, AuDHD or giftedness. Its suggestions are optional learning topics, not clinical conclusions or access restrictions. Answers remain in the current browser page and are not sent or saved by the site.

## Before public launch
Have all educational content and translations reviewed by qualified people and fluent speakers. Obtain appropriate adult support for account, privacy and safeguarding decisions, especially because the project may be used by minors. Publish clear privacy information and terms before collecting personal data.

## Local setup
Keep `index.html`, `styles.css`, `script.js`, `chat.html` and `chat.js` together in the same folder. Open `index.html` in a browser.


## Accounts and profiles — implementation update
The header now includes **Log in** and **Sign up** on the right. After sign-in, these are replaced by an avatar menu with My Profile, Favorites, Settings and Log out. Registration uses email and password; username is optional and a generated non-identifying username is assigned when it is left blank. Users can select a preset avatar, edit their username/avatar, choose a preferred language and save topic cards to Favorites.

The room pages require an authenticated account. Follow `SUPABASE_SETUP.md` and run the complete `supabase-schema.sql` file to create the account, moderated-message and reporting tables. The homepage's learning content and self-exploration remain public.

### Supabase configuration
The browser uses only the Supabase project URL and public publishable/anon key in `supabase-config.js`. Never place a service-role or secret key in browser code. Row Level Security limits profile/favorite access and keeps unapproved chat posts private to their author.

This project is intended for use by minors as well as adults. Do not enable public registration until a trusted adult has helped review privacy, consent, data retention/deletion and safeguarding requirements. Account deletion needs a secure server-side process and is not included in this client-only update. No live community should open until active moderation, reporting, blocking and child-safety protections are implemented and tested.


## Login visibility update
The home page now shows Log in and Sign up in the header and again in the hero section, so the entry points are easy to find on desktop and mobile. The login/register modal is included. Real authentication remains inactive until the Supabase project URL, public anon/publishable key, and SQL schema are configured as described in SUPABASE_SETUP.md.

## Aqua Mist community and Avatar Studio update
- The separate room page uses an Aqua Mist visual theme: layered pale blues, glass-like panels and subtle water-drop highlights, with a Discord-inspired sidebar layout.
- The conversation area now uses Supabase-backed, text-only room posts. All submissions stay pending until a trusted adult moderator approves them. Reporting and a moderation queue are included.
- Private groups, direct messages, file uploads, presence indicators and instant push updates are not included. The message list can be refreshed manually.
- Signed-in users can open **Create / edit avatar** from My profile. The editor offers skin tone, hair colour/style, clothing, background and small accessories, plus a random option. The saved avatar descriptor is stored in the existing `profiles.avatar` text column; no photo upload is needed.
- Existing emoji avatars remain supported. A custom avatar is shown in the account menu and profile.

## Important before enabling community features
The visual preview is not permission to open a public community. Because Different Minds may be used by minors, keep real messaging and private groups disabled until an adult-supported safeguarding review is complete and the system has server-enforced moderation, reporting, blocking, age-appropriate access controls, retention/deletion rules and a tested incident response process. Do not rely on client-side controls alone to protect users.


## Navigation and mobile access review
- The Community/Chat section is positioned immediately after the site header, before the hero section, as requested.
- The separate room page now includes the same account dialog as the homepage, so its Log in and Sign up controls can open the account interface.
- Header controls are allowed to wrap on narrow screens to reduce horizontal overflow.
- These are navigation and layout fixes only. Supabase still needs a project URL, public anon/publishable key and schema before registration can work; live chat remains disabled.
