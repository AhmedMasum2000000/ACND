import { artist } from '../src/data/acnd';
import { profilePage } from './profile';
import articles from './articles.json';

const site = (process.env.SITE_URL || artist.siteUrl).replace(/\/$/, '');
const escape = (s: string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const topics = [...new Set(articles.map(a => a.topic))];
const id = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const label = (i: number) => String(i + 1).padStart(3, '0');

const css = `
*{box-sizing:border-box}
body{background:#111315;color:#f3f3ea;margin:0;font:18px/1.65 system-ui,sans-serif}
header,main,footer{max-width:1100px;margin:auto;padding:24px clamp(20px,5vw,70px)}
header,footer,nav{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
header,footer,small,nav,label{font:600 14px/1.5 ui-monospace,monospace;letter-spacing:.02em}
header{border-bottom:1px solid #414642}
a{color:inherit;text-underline-offset:.22em}
small,header a,nav a,p a,.index a:hover,a:hover{color:#caff72}
h1,h2{font-weight:550;letter-spacing:-.045em;line-height:1.08;text-wrap:balance}
h1{font-size:clamp(2.6rem,6vw,5rem);margin:.36em 0}
h2{font-size:clamp(1.85rem,4vw,2.6rem)}
section{margin:4rem auto;scroll-margin:2rem}
p{max-width:62ch}
article{max-width:720px;margin:2em auto;font-size:clamp(18px,2vw,21px)}
article h1{font-size:clamp(2.25rem,5vw,3.9rem)}
article nav{margin-top:3em;border-top:1px solid #5b6159;padding-top:1.5em}
article nav a{max-width:30ch}
.index a{border-top:1px solid #414642;display:flex;gap:1.3rem;padding:1em 0;text-decoration:none;align-items:baseline}
footer{color:#b0bcb4;border-top:1px solid #414642;font-size:13px;margin-top:3em}
input,select{color:inherit;background:#1b1f22;border:1px solid #626764;border-radius:4px;max-width:100%;padding:.75em;font:16px system-ui}
#filters{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;margin-top:2em}
input{flex:1;min-width:10em}
[hidden]{display:none!important}
`;

function page(path: string, title: string, description: string, body: string, item = false) {
  const url = site + '/' + path;
  const meta = { '@context': 'https://schema.org', '@type': item ? 'Article' : 'CollectionPage',
    url, name: title, ...(item ? { headline: title } : {}), description, inLanguage: 'en',
    author: { '@type': 'Person', '@id': site + '/#artist', name: artist.displayName,
      alternateName: [artist.shortName, artist.name], url: site + '/ahmed-al-masum/' } };
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} | Ahmed Al Masum · ACND</title>
<meta name="description" content="${escape(description)}">
<meta name="author" content="Ahmed Al Masum">
<link rel="canonical" href="${escape(url)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:type" content="${item ? 'article' : 'website'}">
<meta property="og:url" content="${escape(url)}">
<meta property="og:image" content="${escape(site)}/og.jpg">
<meta property="og:description" content="${escape(description)}">
<script type="application/ld+json">${JSON.stringify(meta).replaceAll('<','\\u003c')}</script>
<style>${css}</style></head><body>
<header><a href="${site}/">ACND / DHAKA</a><a href="${site}/journal/">JOURNAL</a></header>
<main>${body}</main>
<footer><a href="${site}/ahmed-al-masum/">Ahmed Al Masum · ACND</a><span>Written with AI assistance. Numerical scenarios are illustrative.</span></footer>
</body></html>`;
}

export function journalPages() {
  const pages = new Map<string,string>();
  pages.set('ahmed-al-masum/', profilePage());
  const featured = articles.find(a => a.slug === 'why-ticket-scans-overcount-attendance');
  if (!featured) throw Error('Missing featured journal article');
  const intro = 'Short articles by Ahmed Al Masum (ACND) on music production, creative coding, data, marketing and live events.';
  const sections = topics.map(topic => `<section id="${id(topic)}"><h2>${escape(topic)}</h2>
    <div class="index">${articles.map((a,i) => a.topic === topic ?
      `<a href="./${a.slug}/"><small>${label(i)}</small>${escape(a.title)}</a>` : '').join('')}</div></section>`).join('');
  pages.set('journal/', page('journal/', 'ACND Journal', intro, `
    <small>${articles.length} ARTICLES / ${topics.length} SUBJECTS</small>
    <h1>ACND Journal</h1><p>${intro}</p>
    <p>Featured · <a href="./${featured.slug}/">${escape(featured.title)}</a></p>
    <div id="filters" hidden><input type="search" aria-label="Search titles" placeholder="Find an article by title">
    <select aria-label="Filter by topic"><option value="">All subjects</option>${topics.map(t => `<option value="${id(t)}">${escape(t)}</option>`).join('')}</select>
    <small role="status"></small></div>
    ${sections}
    <script>
    const filters=document.querySelector('#filters'), input=filters.querySelector('input'), select=filters.querySelector('select');
    function update(){
      let total=0;
      for(const section of document.querySelectorAll('section')){
        let found=0;
        for(const link of section.querySelectorAll('a')){
          link.hidden=!!((select.value && section.id!==select.value)||!link.textContent.toLowerCase().includes(input.value.toLowerCase().trim()));
          if(!link.hidden)found++;
        }
        section.hidden=!found;
        total+=found;
      }
      filters.querySelector('small').textContent=total+' found';
    }
    filters.hidden=false;input.oninput=select.onchange=update;update();
    </script>`));
  articles.forEach((a,i) => {
    const path = 'journal/' + a.slug + '/';
    if (!/^[a-z0-9-]+$/.test(a.slug) || pages.has(path)) throw Error('Invalid journal path ' + path);
    const siblings = articles.filter(b => b.topic === a.topic);
    const next = siblings[(siblings.indexOf(a)+1)%siblings.length];
    const sectionsHtml = a.sections?.map(part => `<h2>${escape(part.heading)}</h2>
      <p>${escape(part.text)}</p>
      ${part.code ? `<pre style="white-space:pre-wrap;overflow-wrap:anywhere;background:#202528;padding:1em;font-size:.82em"><code>${escape(part.code)}</code></pre>` : ''}
      ${part.after ? `<p>${escape(part.after)}</p>` : ''}`) ?? [];
    const sources = a.sources?.map(source =>
      `<p><a href="${escape(source.url)}">${escape(source.label)} ↗</a></p>`) ?? [];
    const details = [...sectionsHtml, ...sources].join('\n');
    pages.set(path, page(path,a.title,a.paragraphs[0],`<article>
      <small>${label(i)} / <a href="../#${id(a.topic)}">${escape(a.topic)}</a></small>
      <h1>${escape(a.title)}</h1>
      <p>By <a rel="author" href="../../ahmed-al-masum/">Ahmed Al Masum (ACND)</a></p>
      ${a.paragraphs.map(p => `<p>${escape(p)}</p>`).join('\n')}
      ${a.reference ? `<p><a href="${escape(a.reference)}">Explore the ACND project reference ↗</a></p>` : ''}
      ${i<2 ? '<p><a href="../../door-demo.sql" download>Download the SQLite ticket scan example</a></p>' : ''}
      ${details}<nav><a href="../">All articles</a><a href="../${next.slug}/">Next · ${escape(next.title)} →</a></nav>
    </article>`,true));
  });
  return pages;
}

