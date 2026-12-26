# Xiva Booking / Xiva Bron

**Status: Experimental — browser-only venue and reservation demo.**

A static HTML/CSS/JavaScript interface for discovering venues in Khiva. It includes searching, category/address filtering, favourites, venue details, sample menus, demo account screens, and reservation requests stored in the current browser.

**[Live browser demo](https://portifolio-phi-topaz-15.vercel.app/demos/xiva-bron/)** — a copy bundled in the [portfolio repository](https://github.com/Shohruh5679/portifolio/tree/main/public/demos/xiva-bron). The live copy and this repository are maintained separately.

## Run locally

From the repository root:

```sh
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open <http://127.0.0.1:8765>. No package installation or database is needed. Use localhost or HTTPS for the browser crypto APIs used by the demo account flow; opening the HTML directly as a file does not provide the same browser capabilities.

## What is implemented

- Search by venue name, address, and category.
- Favourites and venue detail dialogs, with maps/source links when provided.
- Separate sample menus, prices, and food imagery for dining venues.
- Browser-local demo registration and sign-in.
- Reservation form with date, time, guest count, and contact fields.
- Viewing and cancelling the current browser's saved requests.

## Important limits

This is a UI prototype. Requests are not sent to venues, availability is not confirmed, and account state is held in browser storage rather than a server. Do not enter real passwords, personal documents, or sensitive contact data. Previously published demo credentials are intentionally omitted from this guide; the registration page can create a disposable local test account. Clearing site storage removes its local demo data.

Venue details may change. Confirm addresses, phone numbers, prices, and opening hours independently before visiting. The catalogue is not a complete list of all venues in Khiva, and sample menus/prices are not commercial offers.

## Editing and source structure

- `dist/app.js`: venue records and catalogue/reservation UI.
- `dist/menu-data.js`: sample menu, price, and image mappings.
- `dist/auth.js`: browser-local demo accounts and sessions.
- `dist/index.html`, `dist/login.html`, `dist/register.html`: page entry points.
- `dist/styles.css`: styling.

The similarly named `khivabooking_system` repository currently contains QA artifacts and source archives rather than the directly runnable `dist/` app documented here.

## Existing catalogue references

- [All Uzbekistan — Khiva restaurants](https://alluzbekistan.com/restoranlar/mirza-boshi-tea-house-xiva)
- [UzbekAI — Khiva dining](https://uzbekai.com/biznes/xorazm-xiva/food.html)
- [UZORA Travel — dining in Khiva](https://uzora-travel.uz/blog/where-to-eat-in-khiva)

These are content references retained from the original documentation, not endorsements or a claim that every listing remains current.

## Verification and contributions

There is no automated test suite in this repository. After a UI change, serve `dist/` locally and check search, favourites, registration/sign-in, reservation creation/cancellation, keyboard navigation, and a narrow mobile viewport. Use disposable data. Open an issue describing the expected behaviour before a larger change.

## O‘zbekcha

Xivadagi maskanlar katalogi va bron interfeysining brauzer demosi. Qidiruv, filtr, saralanganlar, namuna menyu va lokal bron so‘rovlari mavjud. Haqiqiy bron yuborilmaydi; hisoblar va so‘rovlar shu brauzerda saqlanadi. Yuqoridagi server buyrug‘i bilan `dist/` papkasini oching. Sinov uchun vaqtinchalik hisob yarating, haqiqiy parol yoki maxfiy ma’lumot kiritmang. Maskanga borishdan oldin ma’lumotlarni alohida tasdiqlang.
