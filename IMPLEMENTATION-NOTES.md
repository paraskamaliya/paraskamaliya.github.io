# Portfolio critique fixes

This branch preserves the cream/charcoal palette and serif accents. It does not implement either generated design concept.

- Replaced the full-screen moving-name hero with a readable heading and visible work/contact links. Removed the forced loading delay.
- Replaced sample projects, sample dates and the nonfunctional archive with three linked project overviews based on existing About-page and repository content.
- Removed numbered placeholder imagery from rendered pages. Actual Greta/Quest screenshots, approved implementation details and measured outcomes still need the owner's input; none were invented.
- Replaced the contribution counter/latest-commit feed with three curated public repository links.
- Shortened contact to name, email, message and optional company; added persistent required labels, semantic controls, inline validation, error focus and readable placeholders.
- The static site has no message-delivery service. The contact form explicitly prepares an encoded mailto draft; the visitor must send it in their email application. The page never claims delivery. Direct email is available above the form.
- Added native project/About links, visible focus styles, project sitemap entries and a clearer mobile menu icon.

Before merging, review the employment wording/dates and provide approved product images and outcomes for richer case studies. Direct web delivery requires a separately chosen service and delivery testing.

## Validation

- `npm run build`: passed; all three project routes exported successfully.
- Browser checks at 320px and 390px: no horizontal overflow on inspected pages; no broken images.
- Home project link opens Greta's detail page.
- Empty contact submission shows name/email/message errors and focuses name. Invalid email shows an inline error and focuses email.
- Placeholder computed opacity is 1. Desktop and mobile screenshots reviewed.
- No email was sent; successful email-app handoff and message delivery were not tested.
- Dependency installation reports an existing warning for Next.js 14.2.5; dependency upgrades were outside this design branch.
