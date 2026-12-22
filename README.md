<img src="assets/icon.svg" width="64" height="64" alt="">

# Socha Solutions website

The marketing site for Socha Solutions, a business operations consultancy. One page: approach, services, why Socha, how we work, and a contact form.

Plain HTML, CSS and JavaScript, with no framework and no build step.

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
| `assets/` | Logo files and icon |

## How it behaves

- **Mobile menu:** a button with `aria-expanded`, closed by Escape or by choosing a link.
- **Contact form:** checks the required fields, moves focus to the first problem, and shows each message beside its field. It has no server: it opens the visitor's email app with the message filled in.

## Before launch

Set `CONTACT_EMAIL` at the top of `script.js`. Until then, the form tells visitors it isn't available yet.

## How it was built

Built with Claude Code in [T3 Code](https://t3.codes).
