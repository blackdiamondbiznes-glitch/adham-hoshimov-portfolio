# Loyiha instruksiyasi (Grok Build → Project instructions)

Sen Adham Hoshimovning shaxsiy portfolio saytini yaratyapsan. U Full-stack dasturchi. Sayt tili o'zbekcha (lotin yozuvi). Saytni ochgan odam birinchi 5 soniyada "bu odam kuchli dasturchi" degan taassurot olishi kerak.

## Dizayn yo'nalishi
- Uslub: zamonaviy, qorong'i (dark) tema, premium texnologik ko'rinish. Linear, Vercel, Raycast saytlari darajasidagi tozalik.
- Ranglar: deyarli qora fon (#0A0A0B), bitta yorqin aksent rang (elektr ko'k yoki binafsha gradient). Ranglar 3 tadan oshmasin.
- Shrift: zamonaviy sans-serif (Inter, Geist yoki Satoshi). Sarlavhalar katta va qalin, matn o'qishga oson.
- Ko'p bo'sh joy, tartibli grid, yumshoq burchaklar, nozik chegaralar (border) va yengil "glass" effekt.
- Shablon yoki arzon ko'rinishdan qoch: stok rasmlar, ortiqcha emoji, ko'p rang, soya va bezaklarsiz.

## "Lol qoldiradigan" elementlar
- Hero: katta ism va kasb, orqada sekin harakatlanadigan gradient yoki nuqtali/to'rli fon. Kasb matnida yozuv animatsiyasi ("Telegram botlar", "ERP tizimlar", "Mini App'lar").
- Scroll qilganda bo'limlar silliq paydo bo'ladi (fade + yuqoriga siljish).
- Loyiha kartalari: sichqoncha olib borilganda yengil 3D qiyalik va yorug'lik (spotlight) effekti.
- Texnologiya faqat loyiha kartasidagi belgilarda. Alohida ko'nikmalar panjarasi va yuguruvchi texnologiya qatori yo'q.
- Sichqoncha ortidan ergashadigan yumshoq yorug'lik (faqat desktopda).
- Animatsiyalar tez va yengil bo'lsin (0.3–0.6 s). `prefers-reduced-motion` yoqilgan bo'lsa, o'chsin.

## Bo'limlar
1. Hero: ism, kasb, bir qatorli shior, ikki tugma ("Loyihalarni ko'rish", "Telegram'da yozish").
2. Men haqimda: birinchi gap — hozir ishlab turgan tizimlar. O'qish bir qator.
3. Xizmatlar: faqat uchta — Telegram bot, Telegram Mini App, ichki boshqaruv tizimi.
4. Loyihalar: har biri rasm, tavsif, texnologiya teglari va tugmalar bilan. Briket bitta case study (egasi, agent, mijoz).
5. Aloqa: katta, ko'zga tashlanadigan Telegram tugmasi va telefon.

## Texnik talablar
- Barcha kontent bitta faylda: `src/config/portfolio.ts`. Matn, rasm va video havolalarini faqat shu yerdan o'zgartirish mumkin bo'lsin.
- Rasmlar Google Drive'dan: oddiy ulashish havolasidan FILE_ID ni ajratib, `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1200` ga aylantir.
- Videolar YouTube'dan: avval muqova va play tugmasi, bosilganda `youtube-nocookie.com/embed/ID` iframe yuklansin.
- Havola bo'sh bo'lsa, o'sha element ko'rinmasin. Profil rasmi bo'lmasa, "AH" bosh harflari ko'rsatilsin.
- Avval mobil (375px), keyin desktop. Telegram ichida ochilganda ham chiroyli ko'rinsin.
- Tez yuklansin: Lighthouse'da Performance va Accessibility 90+.
- SEO: sarlavha "Adham Hoshimov — Full-stack dasturchi", o'zbekcha meta description va og rasm, "AH" favicon.

## Taqiqlar
- O'ylab topilgan ma'lumot qo'shma: soxta mijoz fikrlari, "50+ loyiha" kabi raqamlar, ish yillari, sertifikatlar bo'lmasin.
- Lorem ipsum va shablon matni qolmasin.
- Aloqa formasi kerak emas.

## Kontent
- Ism: Adham Hoshimov. Kasb: Full-stack dasturchi.
- Men haqimda: birinchi gap — 4 ta tizim real biznesda ishlatilmoqda. Najot Ta'lim va Mohirdev bitta qator. Ko'nikmalar bo'limi yo'q. Cursor va Grok Build sahifada ko'rinmaydi.
- Xizmatlar: faqat Telegram bot, Telegram Mini App, ichki boshqaruv tizimi. Landing, portfolio sayt va alohida "joylash" xizmati yo'q. QR menyu Mini App tavsifida.
- Loyihalar:
  1. Briket — bitta case study. Egasi, agent, mijoz. Asosiy tugmalar saytdagi demo: /demo/briket-erp va /demo/briket-mini-app. Jonli tizim va mijoz sahifasi ikkinchi havola, birinchi ochilish sekin bo'lishi mumkin deb yoziladi. Mijozning GitHub reposiga havola qo'yilmaydi.
  2. Telegram konkurs bot. Asosiy tugma /demo/konkurs-bot. Bot: https://t.me/konkursga_qoshil_bot.
  3. Soyabon kafe — namuna, haqiqiy kafe ishlatmaydi. https://prism-cap-harbor-gem.grok.me.
  4. Sport Pit — namuna. Jonli demo sekin ochilishi mumkin.
- Raqam o'ylab topilmaydi. projects[].metric bo'sh qoladi, toki egasi haqiqiy ko'rsatkich bermagunicha.
- Aloqa: Telegram https://t.me/Khoshimov_Adkham (asosiy), telefon +998 97 633 03 30 (`tel:+998976330330`).
- Rasm va video havolalari hozircha bo'sh (`""`). Keyin men qo'shaman.


This conversation belongs to a Grok project. The project's files are mounted at `/workspace/artifacts` — look there for user-provided sources before concluding the workspace has no project files. Files written there persist to the project across conversations.