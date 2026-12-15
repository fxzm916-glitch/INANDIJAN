# INANDIJAN — Andijon viloyati turizm statistikasi va tahlil platformasi

**INANDIJAN** — Andijon viloyatining turistik oqimi, ichki turizm ko‘rsatkichlari, joylashtirish vositalari infratuzilmasi, yulduzli va sertifikatlangan mehmonxonalar reyestrlari, Halal-Friendly obyektlar, xalqaro brendlar hamda 2026-yil statistikasi uchun yaratilgan yagona o‘zbekcha raqamli tahlil platformasi.

## Texnologiyalar

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Recharts (interaktiv grafiklar)
- Motion (silliq animatsiyalar)
- Lucide React (ikonkalar)

## Mahalliy ishga tushirish

```bash
npm install
npm run dev
```

Ilova standart tarzda `http://localhost:3000` manzilida ochiladi.

## Ishlab chiqarish uchun yig‘ish (Build)

```bash
npm run build
npm run preview
```

## GitHub Pages orqali joylashtirish

1. Loyihani GitHub repozitoriysiga yuklang.
2. Agar repozitoriy nomi asosiy domenda bo‘lmasa, `vite.config.ts` faylida `base: '/<repo-nomi>/'` parametrini qo‘shing.
3. `npm run build` buyrug‘i orqali `dist/` papkasini yarating.
4. GitHub repozitoriysida **Settings → Pages → GitHub Actions** orqali `dist/` papkasini joylashtiring.
