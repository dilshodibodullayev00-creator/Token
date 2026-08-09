# Signal — Token Skaner'ni Android'ga o'rnatish

Bu ilova **PWA (Progressive Web App)** sifatida tayyorlangan. Ya'ni Play Store'siz,
lekin haqiqiy ilova kabi — o'z ikonkasi bilan bosh ekranda, brauzer panelisiz,
alohida oynada ishlaydi.

Muhim: bu native `.apk` emas. Fayllarni internetga (bepul static hosting'ga)
joylashtirish kerak, chunki Android'da "ilova sifatida o'rnatish" faqat
**HTTPS orqali ochilgan sahifalar** uchun ishlaydi — telefonga to'g'ridan-to'g'ri
fayl sifatida tashlab bo'lmaydi.

## 1-qadam: Fayllarni bepul hostingga joylashtirish

Eng oson yo'l — **Cloudflare Pages** yoki **Netlify Drop**:

1. https://app.netlify.com/drop sahifasiga kiring
2. Ushbu 5 ta faylni bitta papkaga yig'ing:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
   - `icon-512-maskable.png`
3. Shu papkani Netlify Drop oynasiga sudrab tashlang
4. Sizga `https://random-nom-123.netlify.app` kabi havola beriladi — tayyor

(Alternativa: GitHub Pages, Vercel, Cloudflare Pages — barchasi bepul va shu fayllarni
o'zgarishsiz qabul qiladi.)

## 2-qadam: Android telefonda o'rnatish

1. Telefoningizda **Chrome** brauzerini oching
2. 1-qadamda olgan havolani oching
3. Yuqori o'ng burchakdagi **⋮ (uch nuqta)** menyusini bosing
4. **"Ilovani o'rnatish"** yoki **"Bosh ekranga qo'shish"** ni tanlang
5. Tasdiqlang — endi ilova ikonkasi bosh ekraningizda paydo bo'ladi

Shundan keyin uni oddiy ilova kabi ochasiz — brauzer manzil satri yo'q,
to'liq ekranli, alohida oyna.

## Cheklovlar (halol aytib qo'yaman)

- Bu Play Store'da ro'yxatga olinmagan — faqat sizning telefoningizga o'rnatiladi
- Ilovaning **o'zi** (dizayn, tugmalar) offline ham ochiladi, lekin token tekshirish
  har doim internet talab qiladi — chunki u DexScreener, GoPlus, RugCheck va
  sun'iy intellektga real vaqtda ulanadi
- Agar kelajakda haqiqiy Play Store ilovasi kerak bo'lsa, bu PWA'ni
  Android Studio + Bubblewrap (Google'ning rasmiy vositasi) yordamida
  `.apk`/`.aab`ga aylantirish mumkin — bu alohida, kattaroq ish
