# In-Progress Additions

Items flagged as in progress. Each one is either waiting on a decision, on content from the team, or on a check that hasn't been done yet.

## Waiting on a decision

- **Direct delivery for the contact form.** The form currently opens the visitor's email app, addressed to texasspeedboatracing@gmail.com. Messages sent directly to the inbox would need a free form service (Web3Forms or Formspree). That means creating an account and giving the access key to the site. Decision needed: keep the email-app approach, or set up a form service.
- **Public or private contact address.** The address is visible in `contact.js`. A form service would hide it.
- **Design direction documents.** The Navy, cream, and orange palette is in place, but `PRODUCT.md` and the `.impeccable/` surface brief still describe the earlier Nautical direction. A new `DESIGN.md` and direction contract are needed before the impeccable workflow is used again.
- **Color treatment for the detector's two intentional findings.** The cream background (the chosen palette) and the grid texture in the media slots are flagged by the design detector. Suppressing them would hide the rule for the whole file, so that needs your OK.

## Waiting on team content

- **Stage statuses.** Design and Build are shown as "In progress," and Test and Race as "Not started." This is a draft. The team should confirm each one.
- **Last updated date.** Shown as `[date, team to fill in]`.
- **Completion percentage.** Set to 45% as a placeholder. The team gives the number, and the bar's width and `aria-valuenow` in `index.html` are updated together.
- **Team size.** Shown as "To confirm."
- **Next milestone.** Shown as "To be added by the team."
- **Harness explanations.** "What it is" and "How it fits the boat" are placeholders. The team needs to write them.
- **Photos and video.** These are blank slots until real files are added to `media/`: `hero.mp4` or `hero.jpg`, `harness.jpg`, `shop-work.mp4`, and `team.jpg`.
- **Partner logos.** Only a placeholder line. Logos go in once confirmed with the partner.
- **Sponsor claims.** The site makes no sponsor claims. Any sponsor mention needs confirmation first.

## Needs checking

- **Email handoff.** The contact form's mailto link hasn't been tested in a real email app.
- **Phone layout.** The mobile layout hasn't been checked since the latest design changes.
- **Window-width shift.** The layout measured correctly at 1280px. If the shift is still visible on your screen, the window width and what you see are needed to diagnose it.
- **Favicon.** The browser logs a 404 for `favicon.ico`. The site has no icon yet.
- **Hero headline wrap.** At 1440px the headline wraps to three lines. Acceptable, but worth reviewing after the media is in.

## Hosting

- **Private repository.** GitHub Pages doesn't serve private repos on a free account. Check the plan before changing the repo's visibility.
- **Commit.** Nothing has been committed yet. The new files are `style.css`, `contact.js`, `PRODUCT.md`, `UIStyles.md`, and the `media/` folder. `.impeccable/` is runtime data and should stay out of the commit.
