<div align="center">

<img src="src/assets/bitcoin-roatan-logo.png" alt="Bitcoin Roatán" width="140">

# Bitcoin Roatán 🏝️🟠

**A neutral, practical guide to using Bitcoin on Roatán, Honduras**

Where to spend it, where to get it, and who to ask. In English and Spanish. ⚡

[🌐 bitcoinroatan.info](https://bitcoinroatan.info) · [🗺️ The map](https://bitcoinroatan.info/#island-map) · [💬 WhatsApp group](https://chat.whatsapp.com/FQ9Uu5WR6VOGgh5sPaSuFK)

<br>

<a href="https://bitcoinroatan.info/#island-map"><img src=".github/readme/map.jpg" alt="The island map on bitcoinroatan.info: search, filters, a list of nearby places and clustered pins for 93 places that accept Bitcoin on Roatán" width="820"></a>

</div>

---

## 👋 Hello!

[Roatán](https://en.wikipedia.org/wiki/Roat%C3%A1n) is an island off the north coast of Honduras with a growing Bitcoin community. This site is the plain answer to "I'm on the island, how do I use Bitcoin here?"

It is maintained by local organizations and volunteers. The aim is to be accurate and useful, not promotional. No hype, just facts. 🧡

This repository is the code of the site. If you are just visiting: **[open the guide](https://bitcoinroatan.info)**.

## 🚦 Status

**Live** at [bitcoinroatan.info](https://bitcoinroatan.info) (served from Cloudflare since 2026-10-26). The site is one page for now: a "Coming soon" hero with local Bitcoin links, an email sign-up, an events box and the merchant map. The separate guide pages (Why, Use, What's Up, About) were removed on 2026-11-01 and their old links redirect to the front page. At the last check the map listed 93 places.

## 🧭 What is on the site

- 🗺️ **The island map.** Shops, restaurants, hotels and services that accept Bitcoin, with search, category filters and a list of what is near the centre of the map.
- 🔗 **Local links.** Click the "Coming Soon" badge for local Bitcoin projects and places: Bitcoin District, AmityAge, BTCMap, Blink and more.
- 📅 **Events.** A featured event card and the next Bitcoin event from the community calendar.
- ✉️ **Email sign-up.** Get a note when the full guide is ready.

## 🔗 Where the data comes from

- 🗺️ **Merchants:** [BTCMap](https://btcmap.org/map), a community map of Bitcoin-accepting places built on [OpenStreetMap](https://www.openstreetmap.org). The site keeps a copy of every Roatán place and pulls BTCMap changes automatically.
- 📅 **Events:** a community events calendar, shown on the What's Up page.
- 🔗 **Local links and the featured event:** written by hand in this repository (`src/pages/ComingSoon.tsx`, `src/components/FeaturedEventBlock.tsx`).

## 🙌 How to help

- 📍 **A place is missing, closed or wrong on the map?** [Add or fix it on BTCMap](https://btcmap.org/add-location) and the site picks the change up. That is the best fix for merchants.
- ✍️ **A text, link or event on the page is wrong?** [Open an issue](https://github.com/itstomekk/bitcoin-roatan/issues) or send a pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. These corrections are the most useful.
- 💬 **Live on the island or visiting?** Join the [community WhatsApp group](https://chat.whatsapp.com/FQ9Uu5WR6VOGgh5sPaSuFK) and say hi.

Build, API and deploy notes are in [DEVELOPMENT.md](DEVELOPMENT.md). Rules for changing the code (design, images, SEO, what not to touch) are in [AGENTS.md](AGENTS.md).

## 🤝 Related links

- 💬 [Community WhatsApp group](https://chat.whatsapp.com/FQ9Uu5WR6VOGgh5sPaSuFK)
- 🏘️ [Bitcoin District Próspera](https://thebitcoindistrict.com) (the Bitcoin ecosystem within Próspera)
- 📅 [The Bitcoin District events](https://thebitcoindistrict.com/events)
- 🎓 [Bitcoin Center Roatán (AmityAge Academy)](https://www.amityage.com/bitcoin-center-roatan)
- ⚡ [Blink wallet](https://blink.sv)

## 📜 License

[MIT](LICENSE)

---

<details>
<summary>🇪🇸 En español</summary>

**Bitcoin Roatán** es una guía neutral y práctica para usar Bitcoin en [Roatán](https://es.wikipedia.org/wiki/Roat%C3%A1n), Honduras. La mantienen organizaciones locales y voluntarios, y busca ser precisa y útil, no promocional.

🌐 **[Abrir la guía](https://bitcoinroatan.info)** (cambia a ES arriba a la derecha)

**Estado:** en línea. Por ahora el sitio es una sola página: aviso de "Próximamente", enlaces locales, registro de correo, eventos y el mapa de comercios. El sitio está solo en inglés.

**Cómo ayudar:** agrega o corrige comercios en [BTCMap](https://btcmap.org/add-location); si un texto, un cajero o un enlace está mal, [abre un issue](https://github.com/itstomekk/bitcoin-roatan/issues) o manda un pull request (lee [CONTRIBUTING.md](CONTRIBUTING.md)); y si estás en la isla, únete al [grupo de WhatsApp](https://chat.whatsapp.com/FQ9Uu5WR6VOGgh5sPaSuFK).

</details>

<div align="center">

**Don't trust, verify.** ⚡ Hecho con 🧡 en Roatán.

</div>
