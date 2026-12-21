import { artist } from '../src/data/acnd';

const site = (process.env.SITE_URL || artist.siteUrl).replace(/\/$/, '');
const url = site + '/ahmed-al-masum/';
const heading = 'Ahmed Al Masum (ACND) | Producer, DJ and composer in Dhaka';
const summary = 'Ahmed Al Masum, also known as Ahmed Masum, makes electronic music as ACND in Dhaka, Bangladesh. Explore his releases, visual work and articles.';
const tracks = [
  ['SLOWLY SLOWLY', 'Ash Army, ACND & Hridnic', '0Pewf52jmUMMrtT6xteOuM'],
  ['INNA INNA', 'Ash Army, ACND & অপূর্ব', '1IlTzZaMMq7GUMRBQmp4M6'],
  ['Down In Bossa', 'Ash Army & ACND', '4CWC5uq45Apjc0UUk3PLKn'],
  ['Observateur d’étoiles', 'ACND', '2KKx8ekirGh7xB4cm4EQ0S'],
  ['Her...', 'ACND', '1728ckXv0wfIEBhUsGP7TN'],
];
const data = {
  '@context': 'https://schema.org', '@type': 'ProfilePage', url, name: heading,
  description: summary, inLanguage: 'en',
  mainEntity: {
    '@type': 'Person', '@id': site + '/#artist', url, name: artist.displayName,
    alternateName: [artist.shortName, artist.name, artist.legalName],
    image: site + artist.portrait.src, description: summary,
    jobTitle: ['Producer', 'DJ', 'Composer'], sameAs: Object.values(artist.profiles),
    homeLocation: { '@type': 'Place', name: artist.origin },
  },
};

export const profilePage = () => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${heading}</title><meta name="description" content="${summary}">
<link rel="canonical" href="${url}"><link rel="icon" href="../favicon.svg">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="profile"><meta property="og:url" content="${url}">
<meta property="og:title" content="${heading}"><meta property="og:description" content="${summary}">
<meta property="og:image" content="${site}${artist.portrait.src}">
<meta property="og:image:alt" content="Ahmed Al Masum (ACND) in Dhaka">
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
<style>
*{box-sizing:border-box}
body{background:#101213;color:#f6f5eb;font:18px/1.55 system-ui,sans-serif;margin:auto;max-width:1160px;padding:0 clamp(20px,5vw,68px)}
a{color:inherit;text-underline-offset:.25em}
a:hover,a:focus-visible,small,nav a,.links a,section a span{color:#caff72}
nav,footer,.links{display:flex;gap:1em;flex-wrap:wrap;align-items:center}
nav,footer{justify-content:space-between;padding:1.7rem 0}
small,nav,footer,.links{font:600 .88rem/1.55 ui-monospace,monospace;letter-spacing:.035em}
header,section{display:grid;align-items:center;grid-template-columns:1.35fr 1fr;gap:clamp(30px,6vw,90px);padding:clamp(40px,6vw,80px) 0}
header,section,footer{border-top:1px solid #414642}
h1,h2{letter-spacing:-.055em;font-weight:560;line-height:.98;margin:.25em 0}
h1{font-size:clamp(3.5rem,8.8vw,6.35rem)}
h2{font-size:clamp(2rem,4vw,3.4rem)}
img{display:block;width:100%;height:auto}
p,footer,em{color:#c4c9c6}p{max-width:47ch}.links{margin-top:2rem}
section{grid-template-columns:1fr 1.5fr;align-items:start}
section a{display:grid;grid-template-columns:1fr auto;text-decoration:none;border-bottom:1px solid #343b38;padding:1em 0}
section a:first-child{padding-top:0}section a span{grid-column:2;grid-row:1}
em{grid-column:1;font:normal .91rem/1.5 system-ui;margin-top:.3rem}
@media(max-width:720px){header,section{grid-template-columns:1fr}img{max-height:65vh;object-fit:cover;object-position:center 25%}}
</style></head><body>
<nav><a href="../">ACND / MUSIC</a><a href="../journal/">JOURNAL ↗</a></nav>
<main><header><div><small>DHAKA · BANGLADESH</small>
<h1>Ahmed<br>Al Masum</h1>
<p>Ahmed Al Masum is a producer, DJ and composer who records as <strong>ACND</strong>. Also known as Ahmed Masum, he writes about sound, creative coding and the work behind live events.</p>
<div class="links"><a rel="me" href="${artist.profiles.spotify}">Spotify ↗</a><a rel="me" href="${artist.profiles.apple}">Apple Music ↗</a><a rel="me" href="${artist.profiles.github}">GitHub ↗</a></div></div>
<img src="..${artist.portrait.src}" width="1200" height="1600" alt="${artist.portrait.alt}" fetchpriority="high"></header>
<section><div><small>01 / MUSIC</small><h2>Selected tracks</h2><p>Listen on Spotify.</p></div><div>
${tracks.map(([name,credit,key]) => `<a href="https://open.spotify.com/track/${key}">${name}<em>${credit.replaceAll('&','&amp;')}</em><span>↗</span></a>`).join('\n')}
</div></section>
<section><div><small>02 / PROJECTS</small><h2>Behind the work</h2></div><div>
<a href="../field-notes/">Where to freeze a Down In Bossa reel<em>At 0:45, the kick and bass disappear for one bar. See how that break sets up a cut at frame 162.</em><span>→</span></a>
<a href="../down-in-bossa/">Down In Bossa gallery<em>Compare 15 vertical edits and five banners for the collaboration with Ash Army.</em><span>→</span></a>
<a href="../journal/a-slowly-moving-drone-with-one-filter/">A sound that moves in the browser<em>How a filter cycle lasting nearly 27 seconds shapes the ACND website’s sound.</em><span>→</span></a>
<a href="../journal/why-ticket-scans-overcount-attendance/">Counting a crowd with SQL<em>A simulated door report separates repeat scans from unique admissions. Includes a runnable SQLite example.</em><span>→</span></a>
<a href="../journal/">All articles in the ACND Journal<span>→</span></a>
</div></section></main><footer><a href="../">ACND · Ahmed Al Masum</a><a href="#top">Back to top ↑</a></footer>
</body></html>`;
