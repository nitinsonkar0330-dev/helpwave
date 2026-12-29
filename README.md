# HelpWave – Every Small Help Makes a Difference

Ek personal PC-building campaign ka official one-page website.
Goal: ₹1,00,000 (apna PC — Gaming, Coding, AI, Editing). Pehla target: ₹5,000 (Power Supply + UPS).

## Files
- `index.html` – poora page content (14 sections)
- `style.css` – design (dark navy #101827, green #16A36A, gold #D69E36)
- `script.js` – progress, copy UPI, share, daily updates
- `assets/qr-card.jpg` – asli Navi UPI QR card (build time par decode hota hai)
- `.github/workflows/deploy.yml` – GitHub Pages auto-deploy

## Roz update kaise karein
`script.js` ke sabse upar sirf ye badlo:
- `TOTAL_RECEIVED` – ab tak jitne verified paise aaye (₹)
- `TOTAL_SPENT` – ab tak jitna kharch hua (₹)
- `UPDATES` – har din ki entry, jaise `{ d: '30 Dec', t: 'Campaign Update', a: 150 }`

## Hosting
GitHub Pages par free hamesha — har push ke baad workflow khud deploy kar deta hai.

deploy ping: 2026-12-30 00:46 IST (Pages enable ke baad pehla deploy)
