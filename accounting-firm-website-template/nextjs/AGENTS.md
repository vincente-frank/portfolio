# AGENTS.md: accounting firm website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an accounting and bookkeeping firm that works for small businesses. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `.nav__menu` `.menu__close` `#menu`
  - `components/ui/OpLevel.tsx`: `.op-level`
  - `components/ui/ContactForm.tsx`: `.ct-form` `.ct-thanks`
  - scenes in `lib/motion/scenes.js`: `.op-two` `.op-rule` `.op-say` `.l-a` (opening), `.mo-board` `.mo-tasks` (month), `.cl-title` `.cl-half--a` `.cl-half--b` (clients), `.sw-tiles` (switch), `.tm-row` (team), `.rv-stack` (reviews), `.ft-word` `.ghost` (footer)
- The spirit-level vial, the logo mark, the vertical rule and the rings in the switch section are CSS and SVG, not images: recolour them through the CSS variables.
- Client cards sit on the sphere by their inline `--lat` and `--lon` angles. To add a card, give it its own pair (spread them evenly); a card without them sits on the pole on top of another.
- The brand name is split in two halves in two places: the footer wordmark (`.ft-a`, `.ft-b`; its `--len` of 8 is the number of characters of the whole word and sizes it to fill the width) and the grey corner halves (`.ghost__a`, `.ghost__b`). Split your name the same way, or put the whole name in the first half and leave the second empty.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, white review sheets, text on the black screen), `--color-2` #0b0b0b (text, vertical rule, buttons, black second screen, switch tiles once their ring closes), `--color-3` #f2f2f2 (grey client cards, alternate review sheets, switch tiles waiting for their ring), `--color-4` #6b6b6b (labels, column heads, roles, captions, month tasks the marker has not reached), `--color-5` #8f8f8f (grey wordmark halves in the screen corners, ring tracks), `--color-6` #d12a1e (the only accent: level bubble, logo dot, month marker, rings, button hover, full stop), `--color-8` #dadada (hairlines between service rows and under each fee item); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, map): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Book a free call button in the first screen (`components/sections/Opening.tsx`): now `#contact`; owner's target: the booking calendar URL (Calendly, Cal.com) if bookings are taken there, or keep it on the contact form.
- The map icon in the footer: now an OpenStreetMap search for Bristol; owner's target: the map URL of the office.
- The form in `#contact` (`components/ui/ContactForm.tsx`, fields `name`, `email`, `business`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` before the thank-you line is shown, or delete the form.
- The name Evenkeel (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (19, Unsplash: opening 4, clients 10, team 4, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding year and size: "since 2009" (opening caption, clients title, team, principle caption), "Accountants to 340 small firms" / "340 shops, studios and trades" / "340 businesses" (opening, clients note, meta description).
- Promises in the meta description: "Fixed monthly fees, one named accountant, every deadline met."
- Fees: Sole trader £60 a month, Small company £140 (limited companies up to £500k turnover, payroll for up to five), Growing team £260 (payroll for up to twenty-five, a monthly call), Catch-up from £480 once; "Prices exclude VAT. No set-up fee and no notice period" (prices, FAQ "Can I leave?").
- Service promises and deadlines: report "you can read in two minutes", self-assessment "filed by December", hours "by the 20th", payroll "on the same day every month", questionnaire "in month eleven", accounts "signed off a month before the deadline" (services).
- The monthly schedule: Day 1, Day 8, Day 15, Day 22 (month) and "On the 22nd I get one page" (reviews).
- Switching: "takes one afternoon", letter "signed on your phone in a minute", feeds "linked by the end of the day" (switch); "Most clients join mid-year", books up to date "in the first month", one named accountant with a direct number (FAQ).
- UK-specific terms: HMRC, VAT, Making Tax Digital, self-assessment, corporation tax, statutory accounts (services, prices, FAQ, team): change them for another country.
- Client list: 18 invented businesses on the sphere (Hollis & Daughter, Marlow Cycles, Fern Street Flowers, Quayside Barbers, Kiln Lane Pottery, Albion Books, Second Shot, Redland Motors, Pressed, Northfield Hardware, Totterdown Physio, Cole & Pike, Harbour Yoga, Little Wren, Halfpenny Deli, Linden Opticians, Gable Roofing, Southville Vets) and the stock photos captioned as client businesses (clients).
- People: Maya Lindqvist (founder, chartered accountant, "started Evenkeel in 2009 with two clients"), Tom Hale ("nineteen hundred payslips a month"), Ann Whitcombe ("thirty years of self-assessment"), Sami Rahman; the portraits are stock photos (team).
- Reviews: Priya Nair (Fern Street Flowers, "three years in"), Dan Cole (Cole & Pike Joinery, "four thousand pounds of expenses", "filed a month early"), Lewis Marsh (Redland Motors), Hana Wells (Second Shot Coffee, "payroll for nine people") (reviews).
- Hours and place: 08:30-17:30, Monday to Friday, "1 Example Street, Bristol BS1 0ZZ" (contact, menu in `components/ui/NavBar.tsx`), the photo captioned "our office door" (contact).
- Service: "Twenty minutes, free" first call (contact) and "we will call you within one working day" (the form's thank-you line in `components/ui/ContactForm.tsx`).
- Footer: "© 2026 Evenkeel Accountants Ltd · Company no. 00000000", put in the legal name and registration number.

## Known limits
- The month ruler is set for four tasks and the switch section for three tiles: the points where a task or a tile turns black are listed per item in the month and switch scenes in `lib/motion/scenes.js`, and the ring timing in the switch CSS divides the stage in three. Adding or removing one means updating those values.
- Without JavaScript the Menu button cannot open the overlay; the footer links stay reachable.
- The grey corner halves are mid grey (about 3.2:1 on white) so they stay visible; they sit behind the content.
- Review sheets keep some empty space under short quotes, so the stack keeps its rhythm.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Evenkeel left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0b0b0b, `neutral` #f2f2f2, `secondary` or `caption` #6b6b6b, `ghost` #8f8f8f, `tertiary` or `accent-red` #d12a1e, `hairline` #dadada. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-3__label`);
  - text links: `.m-link`, `.m-link-2`, `.m-link-3`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
