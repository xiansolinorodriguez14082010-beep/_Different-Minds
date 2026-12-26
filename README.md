# Different Minds — updated prototype

English-first educational website prototype about neurodiversity, self-exploration and a planned community space.

## Open locally
Keep `index.html`, `styles.css` and `script.js` together in this folder. Open `index.html` in a browser.

## Included in this update
- Responsive landing page and topic panels for ADHD, autism, giftedness and AuDHD.
- Expanded 14-item self-reflection exercise in English and Spanish.
- Reflection groups answers into ADHD-related experiences, autism-related experiences, possible overlap, and learning/curiosity themes.
- Results explain which areas may be worth exploring, without assigning diagnoses or probabilities.
- Chat hub mock-up with five planned rooms: AuDHD, ADHD/TDAH, Autism, Giftedness/High abilities, and General.
- Each room opens on its own dedicated page (`chat.html?room=...`) with room navigation and planned language spaces (English, Spanish, French, Hindi and Arabic).
- Room cards and self-reflection suggestions navigate to a separate room page. Each room currently has an empty-state design rather than simulated messages; this is not a live chat.
- The self-reflection results offer optional links to relevant rooms. They never diagnose, assign labels or restrict access.
- A planned private-groups area is shown as moderated invitation-only group spaces, not one-to-one direct messaging.
- Responsive layout and English/Spanish language toggles on the hub and room pages.

## Important limitations
The self-reflection exercise is original, educational and not clinically validated. It is not a diagnostic or screening tool and cannot identify, confirm or rule out ADHD, autism, AuDHD or giftedness. The ADHD/autism associations are broad topic prompts, not clinical criteria. Giftedness cannot be determined by this questionnaire. Experiences may overlap and can have other explanations, including sleep, stress, anxiety, health, environment and learning needs. If experiences are worrying or affect daily life, consider discussing them with a qualified professional or trusted adult.

Answers are processed locally in the current browser page and are not transmitted or saved by this site.

## Community status
Community/Chat is a visual preview only. There is no live chat, user account, registration, messaging, database or moderation backend in this prototype. Do not present it as an open community. Before launching any real group chat, implement and test privacy protections, age-appropriate safeguards, reporting, blocking, moderation, clear community rules, data retention/deletion controls and an incident response process. Avoid direct messaging between adults and minors in the initial design. Do not use test results to assign or restrict access to rooms.

## Before public launch
Review all educational content with reliable sources and qualified reviewers. Obtain appropriate adult support for account, privacy and safeguarding decisions, especially because the project may be used by minors. Publish a clear privacy notice and terms before collecting any personal data.


## Dedicated room pages
The chat hub links to five room views using `chat.html?room=audhd`, `adhd`, `autism`, `gifted` or `general`. The sidebar lets visitors move between rooms, and each room shows planned language channels and an empty state. Selecting a language is visual only. No messages can be sent and no accounts or user data are collected.


## Homepage order update
The Community/Chat section now appears immediately after the site header and before the hero introduction. The navigation still links to `#community`, and the room cards continue to open the separate `chat.html?room=...` views. Community remains a visual prototype only; it is not a live chat.
