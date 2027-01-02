# recoverEDU

recoverEDU is an education-first website about eating disorder (ED) recovery.
Slogan: "recover for you" (never change it).
Main audience: teen girls, but it must work for anyone who is struggling.
Goal: teach gently, and make help one tap away.

## Safety rules (never break these)

- No numbers about weight, calories, BMI, sizes or clothing sizes, anywhere: copy, examples, placeholder text, alt text.
- No body images, before-and-after images or photos of people's bodies. Use illustrations, plants and nature only.
- No food in garden illustrations (no fruit or vegetables). Flowers, leaves, seedlings and butterflies are fine.
- No diet, exercise or "healthy eating" tips.
- Every page must reach help in one tap: the floating "Get help now" button and the Get help page.
- Hard topics get a short content note at the top.
- The site is education and community, not treatment. Say so in the footer.
- If you're unsure whether something could be triggering, leave it out and ask me.

## Help numbers (US). Check them before every launch.

- 988 Suicide & Crisis Lifeline: call or text 988, 24/7. Links: `tel:988` and `sms:988`.
- National Alliance for Eating Disorders helpline: 866-662-1235, weekdays 9 am to 7 pm ET. Link: `tel:+18666621235`.
- ANAD helpline: 1-888-375-7767, weekdays 9 am to 9 pm CT. Link: `tel:+18883757767`.
- Emergency: 911.
- Always show the hours for the ED helplines, because they aren't 24/7.
- Every phone number must be a tappable `tel:` link.

## Pages

Menu: Learn, Stories, Get help, About.
The garden (community) is closed for now. Keep it out of the menu. Show only a small "The garden is still growing" card on the home page.

Home sections, in order: header, hero, (garden illustration band, later), "Need help now?" cards, Start learning (6 guide tiles), one featured story, Our safety promise (navy band), "The garden is still growing" card, footer, plus the floating "Get help now" button.

## Design

- All colors, fonts, spacing, borders, corners and shadows live in `variables.css`. Use its variables (`var(--text-heading)` and so on), never hard-coded values.
- Use the role variables (`--text-*`, `--bg-*`, `--border-*`) in components, not the raw `--color-*` ones.
- Fonts: Plus Jakarta Sans 800 for headings, Nunito Sans for body text, Shantell Sans 700 for the wordmark and handwritten notes. Only load the weights in use.
- Small text on light backgrounds uses rose (`--text-accent`), never pink, which is too low-contrast.
- Feel: calm, single column, a little playful. App-style rounded tiles, scrapbook touches like tape and stickers, soft navy-tinted shadows.
- A full-width garden illustration band comes later. Don't add one yet.

## Accessibility (required)

- Text contrast at least 4.5:1 (3:1 for large text).
- Visible focus ring on everything clickable: `outline: var(--focus-outline); outline-offset: var(--focus-ring-offset);` on `:focus-visible`.
- Touch targets at least 44px.
- Decorative SVGs get `aria-hidden="true"`. Meaningful images get alt text.
- Respect `prefers-reduced-motion`.
- Check every page at phone width (375px) as well as desktop.

## Writing voice

Warm, plain and hopeful, like a kind older sister. Short sentences, about a 13-year-old reading level. Never shaming, never preachy, never clinical. "You" more than "we".

## How to work with me

- I'm learning, so explain what you changed and why in plain words.
- Make small changes, one at a time, and tell me how to check each one in the browser.
- Ask before adding new libraries or tools, or before deleting files.
- Don't create new pages, guides or docs unless I ask. Links to pages that don't exist yet stay as `#` placeholders.