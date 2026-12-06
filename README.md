# 🚗 Carsafi

![CI](https://github.com/BUNDI364/carsafi/actions/workflows/ci.yml/badge.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

A fast, mobile-first website for a car services business: **car wash, servicing, repairs, diagnostics, tyres and body work**. Customers pick a service and the booking opens in **WhatsApp**, ready to send.

**Live site:** _add your deployed link here_

## ✨ Features
- Responsive, mobile-first design with automatic light and dark mode
- Service catalogue driven by one config file
- Booking form with validation that sends a pre-filled WhatsApp message
- Accessible markup (labels, focus styles, reduced-motion support)
- SEO metadata and social preview tags
- Static export: no server needed, hosts free anywhere

## 🧰 Tech stack
Next.js 14 (App Router) · React 18 · TypeScript · plain CSS · GitHub Actions CI

## 🚀 Run locally
```bash
git clone https://github.com/BUNDI364/carsafi.git
cd carsafi
npm install
npm run dev          # http://localhost:3000
```

Other commands:
```bash
npm run lint         # type-check
npm run build        # production build into /out
```

## ✏️ Customise
Edit **`lib/site.ts`**: business name, city, phone/WhatsApp number, email, opening hours, services, steps and FAQs. The whole site updates from that file.

> ⚠️ Replace the placeholder WhatsApp number (`254700000000`) with the real one before going live.

## 🌍 Deploy for free (Vercel)
1. Sign in at vercel.com with your GitHub account.
2. **Add New → Project**, then import `BUNDI364/carsafi`.
3. Keep the defaults (Vercel detects Next.js) and click **Deploy**.
4. Every `git push` to `main` redeploys automatically.

Netlify works the same way: connect the repo, build command `npm run build`, publish directory `out`.

## 🗂️ Project structure
```
app/            pages, layout and global styles
components/     BookingForm (client component)
lib/site.ts     all business content and settings
.github/        CI workflow (type-check + build)
```

## 🗺️ Roadmap
- [x] Landing page with services, how it works and FAQ
- [x] WhatsApp booking form with validation
- [x] CI and static export
- [ ] Real photos and gallery
- [ ] Customer reviews section
- [ ] Map and directions
- [ ] Swahili / English language toggle
- [ ] Simple admin page for managing bookings

## 📜 License
MIT, see [LICENSE](LICENSE).
