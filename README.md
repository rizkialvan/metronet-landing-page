# Metronet — Landing Page

Landing page untuk **Metronet** (provider internet rumah fiber optik).
Dibangun sebagai static site, super ringan, tinggal upload ke hosting apa aja.

## 🌐 Live Preview
Lagi running di: `http://10.243.255.241:8080/`

## 📁 Struktur File
```
metro-network/
├── index.html              # Single-page landing
├── assets/
│   ├── css/style.css       # Design system + custom styling
│   ├── js/main.js          # Navbar, reveal animations, speed gauge
│   └── img/
│       ├── logo.svg        # Logo Metronet (SVG, scalable)
│       └── favicon.svg     # Favicon
├── robots.txt              # SEO crawl rules
└── sitemap.xml             # SEO sitemap
```

## ✨ Sections (10 total)
1. **Navbar** sticky, glassmorphism, auto active link on scroll
2. **Hero** — headline, dual CTA, animated speed gauge (40 Mbps), live stats
3. **Trust Bar** — 4 trust signals (garansi, instalasi, tanpa biaya, CS)
4. **Paket** — 3 pricing cards (Home Start / Advance / Max), featured "Paling Populer"
5. **Fitur** — 6 feature cards (kenapa pilih Metronet)
6. **Cara Pasang** — 3-step onboarding
7. **Testimoni** — 3 testimoni pelanggan dengan rating
8. **Coverage** — Dark section dengan 10 kota pills
9. **FAQ** — 6 pertanyaan dengan accordion interaktif
10. **CTA Banner** + **Footer** + **Floating WhatsApp button**

## 🎨 Design System
- **Primary**: Deep Navy `#0A2540`
- **Accent**: Electric Mint `#00D4A0` → Cyan `#2DD4FF` gradient
- **Warm**: Orange `#FFB020` (untuk badge "Paling Populer")
- **Font**: Inter (Google Fonts)
- **Framework**: Bootstrap 5.3 + Bootstrap Icons
- **Total page weight**: ~60KB (HTML+CSS+JS, tanpa dependency eksternal sudah di-cache)

## 📱 Fully Responsive
Breakpoints:
- `≥992px` desktop (3-col pricing, full navbar)
- `576-991px` tablet (2-col features, hamburger menu)
- `<576px` mobile (1-col stack, speedometer 160px, full-width CTAs)

## 🔍 SEO
- Schema.org `LocalBusiness` JSON-LD
- Open Graph + Twitter Card meta
- Canonical URL, robots.txt, sitemap.xml
- Semantic HTML5 (`<section>`, `<header>`, `<footer>`, `<article>`)
- Heading hierarchy proper (H1 → H6)

## 🛠️ Customization Cepat

### Ganti nomor WhatsApp
Cari `6285156780107` di `index.html` (ada di banyak tempat), replace dengan nomor lu.

### Ganti harga / paket
Edit `<section id="paket">` di `index.html` (line ~250-an).

### Ganti warna brand
Edit CSS variables di `assets/css/style.css` (top of file):
```css
--mn-primary: #0A2540;
--mn-accent: #00D4A0;
```

## 🚀 Cara Deploy
Static site — bisa upload ke:
- **Netlify / Vercel** → drag & drop folder
- **GitHub Pages** → push ke repo, enable Pages
- **Cloudflare Pages** → connect repo
- **Hosting biasa (cPanel)** → upload via File Manager / FTP

Gak butuh build step, gak butuh Node.js. Tinggal upload.
