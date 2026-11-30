# Xiva Bron — demo

Xiva shahri uchun kafe, restoran, choyxona va dacha katalogi hamda demo bron interfeysi. HTML, CSS va oddiy JavaScript bilan yozilgan.

## Ishga tushirish

`dist/index.html` faylini brauzerda oching yoki `dist` ichida `python -m http.server 8765` buyrug‘ini ishga tushiring.

## Nimalar ishlaydi

- Maskanlarni nomi, manzili va turi bo‘yicha qidirish va filtrlash
- Saralangan joylarni saqlash
- Maskan tafsilotlari, xarita va mavjud bo‘lsa manba havolasi
- Har bir ovqatlanish joyi uchun alohida namuna menyu va demo narxlar
- Sinov hisobiga kirish sahifasi (`demo@xiva.uz` / `Demo1234`)
- Sana, vaqt, mehmonlar va aloqa ma’lumotlari bilan demo bron so‘rovi
- Bron so‘rovlarini shu brauzerda ko‘rish va bekor qilish

Bronlar `localStorage`da, demo login esa shu tabning `sessionStorage` xotirasida saqlanadi. Bu haqiqiy autentifikatsiya yoki maxfiy ma’lumotlarni himoyalash tizimi emas. Bronlar maskanga yuborilmaydi. Menyu va narxlar ham namuna bo‘lib, maskanlarning rasmiy taklifi emas. Katalogdagi rasmlar haqiqiy joylarning fotosuratlari emas, Xiva mavzusida yaratilgan illyustratsiyalar. Dacha kartalari ham namuna e’lonlar. Haqiqiy bron tizimi uchun server, maskanlar bilan kelishilgan ma’lumotlar, mavjudlik jadvali va xabarnoma kanali kerak.

## Ma’lumot manbalari

- [All Uzbekistan — Xiva restoranlari](https://alluzbekistan.com/restoranlar/mirza-boshi-tea-house-xiva)
- [UzbekAI — Xiva ovqatlanish joylari](https://uzbekai.com/biznes/xorazm-xiva/food.html)
- [UZORA Travel — Xivada ovqatlanish](https://uzora-travel.uz/blog/where-to-eat-in-khiva)

Manzil, telefon va ish vaqti o‘zgarishi mumkin. Real borishdan oldin maskan bilan tasdiqlang. Barcha shahar maskanlarining to‘liq ro‘yxati deb qabul qilmang.

## Kontentni tahrirlash

Maskanlar ro‘yxati `dist/app.js` faylining boshidagi `venues` massivida, demo menyu va narxlar `dist/menu-data.js` faylida joylashgan. Dacha uchun haqiqiy hamkor ma’lumotlari kelganda `demo:true` o‘rniga manzil, aloqa va manba qo‘shish mumkin.
