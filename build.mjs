import { writeFileSync, copyFileSync } from 'node:fs';
import { lodge as L } from './src/site.mjs';
import { pages } from './src/pages.mjs';

// Where the site lives now. While this isn't the lodge's own address, search engines are told to skip it.
// At launch, change `site` to `home` and rebuild.
const home = 'https://www.croatianlodge.com/';
const site = 'https://lukapranjeta101.github.io/croatian-lodge/';

const nav = [['index.html', 'Home'], ['weddings.html', 'Weddings'], ['events.html', 'Parties and events'], ['index.html#rooms', 'The halls'], ['heritage.html', 'Our heritage'], ['contact.html', 'Contact']];
const checks = [...Array(25)].map((_, i) => i % 2 ? '' : `<path d="M${i % 5} ${i / 5 | 0}h1v1h-1z"/>`).join('');
const mark = `<svg class="mark" viewBox="-.2 -.2 5.4 5.4" aria-hidden="true">${checks}<path class="edge" d="M0 0h5v5H0z"/></svg>`;
const schema = {
  '@context': 'https://schema.org', '@type': 'EventVenue', name: L.name, telephone: L.tel, email: L.email,
  url: home, maximumAttendeeCapacity: L.mainHall, sameAs: [L.instagram, L.facebook],
  address: { '@type': 'PostalAddress', streetAddress: L.street, addressLocality: 'Eastlake', addressRegion: 'OH', postalCode: '44095', addressCountry: 'US' },
};
const links = (current) => nav.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ''}>${t}</a>`).join('\n      ');

const layout = (p) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:image" content="${site}img/share.jpg">${site === home ? '' : '\n<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#4d1021">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600&family=Source+Serif+4:ital,opsz,wght@1,8..60,600&family=WindSong&display=swap">
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top${p.plain ? ' plain' : ''}">
  <button class="menu caps" aria-haspopup="dialog">Menu</button>
  <a class="brand" href="index.html" aria-label="${L.name}, home">${mark}<span>American Croatian</span><small class="caps">Lodge</small></a>
  <div class="top-links caps">
    <a class="box" href="contact.html">Book a tour</a>
    <a class="box" href="contact.html">Ask about a date</a>
    <a href="tel:${L.tel}">${L.phone}</a>
  </div>
</header>
<dialog class="drawer" aria-label="Menu">
  <button class="close caps">Close</button>
  <nav aria-label="Main">
      ${links(p.file)}
  </nav>
  <p><a href="tel:${L.tel}">${L.phone}</a><br>${L.street}, ${L.city}</p>
</dialog>
<main id="main">
${p.body}
</main>
<footer class="foot">
  <div class="foot-grid">
    <a class="brand" href="index.html" aria-label="${L.name}, home">${mark}<span>American Croatian</span><small class="caps">Lodge</small></a>
    <dl>
      <dt class="caps">Phone</dt><dd><a href="tel:${L.tel}">${L.phone}</a></dd>
      <dt class="caps">Email</dt><dd><a href="mailto:${L.email}">${L.email}</a></dd>
      <dt class="caps">Address</dt><dd><a href="${L.map}">${L.street}, ${L.city}</a></dd>
    </dl>
    <nav class="caps" aria-label="Follow"><a href="${L.instagram}">Instagram</a><a href="${L.facebook}">Facebook</a></nav>
    <nav class="caps" aria-label="Footer">${links()}</nav>
  </div>
  <p class="foot-base">Office hours ${L.office}</p>
</footer>
${p.plain ? '' : `<div class="quick caps"><a href="tel:${L.tel}">Call the lodge</a><a href="contact.html">Ask about a date</a></div>
`}<script src="main.js"></script>
</body>
</html>
`;

for (const p of pages) writeFileSync(p.file, layout(p));
for (const f of ['style.css', 'main.js']) copyFileSync(`src/${f}`, f);
writeFileSync('icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 5" fill="#4d1021"><path fill="#fff" d="M0 0h5v5H0z"/>${checks}</svg>`);
console.log(`Built ${pages.length} pages`);
