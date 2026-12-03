# Educated Mageza Holdings

Website for **Educated Mageza Holdings** — a South African multi-service company offering web design, custom business systems, and logistics & transport solutions.

**Live site:** <https://teboho-mohale98.github.io/educatedMageza/>

## Contents

- `index.html` — the single-page site (About, Services, Portfolio, Contact, Quote)
- `styles.css` — all styling, responsive down to small phones
- `script.js` — mobile menu, scroll effects, and the contact/quote forms
- `images/` — portfolio screenshots

## Contact forms

The site is static (GitHub Pages), so the Contact and Quote forms open **WhatsApp** with the
visitor's details pre-filled, addressed to 076 822 8219. To change the number, edit
`WHATSAPP_NUMBER` at the top of `script.js` and the `tel:` / `wa.me` links in `index.html`.

## Deploying

Every push to `main` deploys automatically via `.github/workflows/static.yml`.
