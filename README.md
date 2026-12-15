# INANDIJAN — Andijon viloyati turizm statistikasi va tahlil platformasi

**INANDIJAN** — Andijon viloyatining turistik oqimi, ichki turizm ko‘rsatkichlari, joylashtirish vositalari infratuzilmasi, yulduzli va sertifikatlangan mehmonxonalar reyestrlari, Halal-Friendly obyektlar, xalqaro brendlar hamda 2026-yil statistikasi uchun yaratilgan yagona o‘zbekcha raqamli tahlil platformasi.

- **GitHub repozitoriy:** `https://github.com/fxzm916-glitch/INANDIJAN`
- **GitHub Pages manzili:** `https://fxzm916-glitch.github.io/INANDIJAN/`

## Texnologiyalar

- React 19 + TypeScript
- Vite 8 (`base: '/INANDIJAN/'`)
- Tailwind CSS v4
- Recharts (interaktiv grafiklar)
- Motion (silliq animatsiyalar)
- Lucide React (ikonkalar)
- Express (`server.ts` — to‘liq backend va admin tahrirlash rejimi uchun)

## Mahalliy ishga tushirish

```bash
npm install
npm run dev
```

Ilova `http://localhost:3000/INANDIJAN/` manzilida ochiladi (`/` avtomatik ravishda `/INANDIJAN/` ga yo‘naltiriladi).

## Ishlab chiqarish uchun yig‘ish (Build)

```bash
npm install
npm run build
npm run preview
```

Build natijasi `dist/` papkasida yaratiladi (`index.html`, `404.html`, `.nojekyll`, optimallashtirilgan JS/CSS va barcha rasmlar).

## GitHub Pages orqali avtomatik joylashtirish

Loyihada `.github/workflows/deploy.yml` avtomatik joylashtirish tizimi sozlangan:

1. Loyihani `fxzm916-glitch/INANDIJAN` repozitoriysining `main` branchiga push qiling.
2. GitHub repozitoriysida **Settings → Pages → Build and deployment → Source** bo‘limida **GitHub Actions** ni tanlang.
3. Har bir `push` da GitHub Actions avtomatik ravishda `npm install` va `npm run build` ni bajarib, `dist/` papkasini `https://fxzm916-glitch.github.io/INANDIJAN/` manziliga joylashtiradi.

## Statik hosting va Backend (Admin paneli) haqida eslatma

- **GitHub Pages (statik hosting):** Barcha bo‘limlar, animatsiyalar, statistikalar, 14 ta interaktiv grafik, mehmonxonalar kataloglari, qidiruv/filtrlar, fotogalereya va PDF/CSV hisobot eksporti to‘liq ishlaydi.
- **Backend API (`/api/*`):** Admin 3 xonali PIN-kod autentifikatsiyasi, ma’lumotlarni serverda doimiy saqlash (`PUT /api/admin/content`) va qurilmadan rasm yuklash (`POST /api/admin/upload`) Node.js Express serverini (`server.ts`) talab qiladi. GitHub Pages'da admin paneli yashirincha olib tashlanmagan — statik rejimda foydalanuvchiga aniq tushuntirish ko‘rsatiladi. To‘liq admin boshqaruvi uchun `npm run start` orqali Node.js serverini ishga tushiring yoki tashqi backend manzilini `VITE_API_BASE_URL` orqali ulang.
