# Kashyap Cookies

A mobile-first cookie ordering website with two ordering paths:

1. **Order now:** add boxes to the bag and send the order to WhatsApp. The site shows a 3–5 day estimated availability.
2. **Occasion pre-order:** send an occasion, date, quantity, flavour and customisation details to WhatsApp. The site advertises a 10% pre-order discount, with eligibility and final pricing confirmed manually.

## Files

- `index.html`: the page layout, product cards and pre-order form.
- `style.css`: styling. The colours are taken from the logo (chocolate, gold and cream).
- `app.js`: the bag, the WhatsApp order message, the pre-order message and the date limit (pre-orders start from tomorrow).
- `assets/`: the logo and the compressed product photos.

## Products and prices

The four boxes and their prices are written in `index.html` (name, description, price) and repeated in the `data-` attributes of each "+" button. Change them in both places.

| Box | Price |
| --- | --- |
| Classic Choc Chunk | ₹199 / box |
| Double Chocolate | ₹219 / box |
| Red Velvet | ₹229 / box |
| Pistachio Dream | ₹259 / box |

Product names, descriptions, photos and prices are the ones from the original site. Confirm them before you take live orders.

## WhatsApp

Orders and pre-order enquiries go to +91 90393 88696 (`919039388696`). To change the number, edit `WHATSAPP` at the top of `app.js` and the `wa.me` links in `index.html`.

## Before publishing

- Confirm the pre-order discount amount and eligibility before accepting orders. The page currently says 10%.
- The Pistachio Dream card has no photo yet (the original photo link was broken). It shows a brand panel instead. Add a photo by replacing the `product-media--plain` block in `index.html` with an `<img>`.
- Replace the sample product photos in `assets/img/` with the bakery's own photography when available.
- This is a front-end ordering site. It sends enquiries to WhatsApp. It does not take payments, calculate delivery, or store orders in a database.

## Deploy

Upload the contents of this folder to a static host such as GitHub Pages or Cloudflare Pages. The page links point to `https://shauryajaspal-bot.github.io/kashyap-cookies-website/`; update them if the address changes.
