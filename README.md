<img src="assets/img/socha-mark.svg" width="64" height="56" alt="Socha Solutions logo mark">

# Socha Solutions website

**Live site:** https://kkindt.github.io/socha-solutions-website/

The marketing site for Socha Solutions, a business operations consultancy whose tagline is *Simplify. Systemize. Scale.* It replaces the earlier Wix site at sochasolutions.com, which still showed template placeholder content.

Plain HTML, CSS and JavaScript, with no framework and no build step. It is hosted on GitHub Pages from the `main` branch, so every push to `main` updates the live site.

## What's on the page

It is a single page, in this order:

1. **Hero:** the tagline in the three logo colors, with the logo mark assembling itself as the page loads, plus *Get Started* and *Explore Services* buttons.
2. **Our approach:** three cards, Simplify, Systemize and Scale, that explain how an engagement works.
3. **Services:** Governance, Risk & Compliance; Analytics; Project Management; and Product Development, each with a short description and three focus areas.
4. **Why Socha:** "With the right team, great things can happen", with Speed & Security, Flexibility & Scalability and Better Collaboration.
5. **How we work:** four steps: Discover, Design, Implement and Scale.
6. **Contact:** a form asking for name, email, company, the service of interest and a message.

The colors are taken directly from the logo artwork: orange `#FF6700`, teal `#006466` and purple `#4D194D`. Headings use Montserrat, the tagline style uses Raleway and body text uses Inter, all loaded from Google Fonts.

## Run it

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page and its content |
| `styles.css` | Layout, colors and type |
| `script.js` | Mobile menu, current-section highlight, reveal on scroll, contact form |
| `assets/img/` | Logo, logo with tagline, and the logo mark as SVG (also the favicon) |

## How it behaves

- **Mobile menu:** a button with `aria-expanded`, closed by Escape or by choosing a link.
- **Contact form:** checks the required fields, moves focus to the first problem, and shows each message beside its field. It has no server: it opens the visitor's email app with the message filled in.
- **Motion:** animations and scroll reveals are turned off for visitors who ask their system for reduced motion.

## Before launch

- Set `CONTACT_EMAIL` at the top of `script.js`. Until then, the form tells visitors it isn't available yet.
- To serve the site at sochasolutions.com, add the custom domain in the repository's Pages settings and point the domain's DNS records at GitHub Pages.

## How it was built

Built with Claude Code in [T3 Code](https://t3.codes).
