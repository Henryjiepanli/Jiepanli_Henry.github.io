import fs from 'node:fs';

const base = new URL('.', import.meta.url);
const esc = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');
const readJson = name => JSON.parse(fs.readFileSync(new URL(name, base), 'utf8'));
const papers = readJson('publications.json');
const { contests, awards } = readJson('recognition.json');
const indent = (html, width) => html.split('\n').map(line => line ? ' '.repeat(width) + line : '').join('\n');
const link = (label, url) => `<a class="" href="${esc(url)}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
const scholarUrl = 'https://scholar.google.com/citations?user=b48r5BIAAAAJ';

function article(paper) {
  const search = [paper.title, paper.authors, paper.venue, paper.year].join(' ').toLowerCase();
  const badge = paper.status !== 'Published' ? paper.status
    : paper.venue.includes('Oral') ? 'Oral' : paper.id === 4 ? 'Highlight' : '';
  const title = paper.paper ? `<a href="${esc(paper.paper)}">${esc(paper.title)}</a>` : esc(paper.title);
  const authors = esc(paper.authors).replaceAll('Jiepan Li', '<strong>Jiepan Li</strong>');
  const primary = paper.paper ? link('Paper', paper.paper)
    : `<span class="status">${esc(paper.status)}${paper.year ? ' · ' + esc(paper.year) : ''}</span>`;
  const links = [primary, ...paper.links.map(item => link(item.label, item.url))];
  const overview = ['<summary>Overview</summary>', `<p>${esc(paper.intro)}</p>`];
  if (paper.image) overview.push(`<a href="${esc(paper.image)}">View research figure ↗</a>`);

  return `<article class="publication" data-category="${esc(paper.category)}"
  data-search="${esc(search)}">
  <div class="pub-year">${esc(paper.year || '—')}<span>${esc(badge)}</span></div>
  <div class="pub-body">
    <h3>${title}</h3>
    <p class="authors">${authors}</p>
    <p class="venue">${esc(paper.venue)}</p>
    <div class="pub-links">
${indent(links.join('\n'), 6)}
      <details>
${indent(overview.join('\n'), 8)}
      </details>
    </div>
  </div>
</article>`;
}

for (const paper of papers) {
  if (!paper.title || !paper.authors || !Array.isArray(paper.links)) throw new Error('Invalid paper: ' + paper.id);
}

const filters = ['All', 'Disasters', 'Earth Observation', 'Learning'].map((name, index) =>
  `<button type="button" data-filter="${name}" aria-pressed="${index === 0}">${name}</button>`);
const sortedPapers = [...papers].sort((left, right) => Number(right.year || 2025) - Number(left.year || 2025));
const publicationList = sortedPapers.map(article).join('\n\n');
const challengeList = contests.slice(0, 5).map((contest, index) => {
  const topic = index < 2 ? 'Building damage assessment'
    : index === 2 ? 'Multimodal land-cover mapping' : 'Rapid flood mapping';
  return `<a class="challenge" href="${esc(contest.url)}">
  <span class="rank">01<span>PLACE</span></span>
  <div>
    <h4>${esc(contest.name)}</h4>
    <p>${topic}</p>
  </div>
  <span aria-hidden="true">↗</span>
</a>`;
}).join('\n');
const moreChallenges = contests.slice(5).map(contest => `<p>${link(contest.name, contest.url)}<br>${esc(contest.text)}</p>`);
const honors = awards.map(award => `<li>${esc(award)}</li>`);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Jiepan Li, Hongyi Postdoctoral Fellow at Wuhan University. Research in disaster mapping, multimodal Earth observation and uncertainty-aware learning.">
    <meta name="theme-color" content="#18564e">
    <meta property="og:title" content="Jiepan Li | Earth Observation & Visual Learning">
    <meta property="og:description" content="Uncertainty-aware and multimodal learning for understanding our changing Earth.">
    <title>Jiepan Li | Earth Observation & Visual Learning</title>
    <link rel="icon" href="favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <a class="skip" href="#main">Skip to content</a>
    <header class="header">
      <a class="wordmark" href="#about">JL<span>Jiepan Li</span></a>
      <nav aria-label="Main navigation">
        <a href="#publications">Publications</a>
        <a href="#recognition">Recognition</a>
        <a href="#about-details">About</a>
      </nav>
      <a class="contact-link" href="mailto:jiepanli@whu.edu.cn">Let's connect <span aria-hidden="true">↗</span></a>
    </header>

    <main id="main">
      <section class="hero wrap" id="about">
        <div class="hero-copy">
          <p class="eyebrow"><span class="dot"></span> EARTH OBSERVATION / VISUAL LEARNING</p>
          <div class="identity">
            <img class="portrait" src="images/ljp.jpg" width="88" height="88" alt="Portrait of Jiepan Li">
            <h1>Jiepan Li</h1>
          </div>
          <p class="role">Hongyi Postdoctoral Fellow<br><span>LIESMARS, Wuhan University</span></p>
          <h2>Understanding our<br>changing <em>Earth.</em></h2>
          <p class="lead">I develop uncertainty-aware and multimodal learning methods for Earth observation, with a focus on flood mapping and building damage assessment.</p>
          <div class="socials">
            ${link('Google Scholar', scholarUrl)}
            ${link('GitHub', 'https://github.com/Henryjiepanli')}
            ${link('Email', 'mailto:jiepanli@whu.edu.cn')}
          </div>
        </div>
        <div class="hero-art">
          <img class="hero-research-image" src="images/research-hero.png" alt="Optical and radar views of a floodplain with flood and building mapping" width="1122" height="1402">
          <a class="art-caption" href="#publications">Explore publications <span>↓</span></a>
        </div>
      </section>

      <section class="highlights wrap" aria-label="Recent highlights">
        <p class="eyebrow">RECENT HIGHLIGHTS</p>
        <div>
          <span class="date">2026</span>
          <p>Champion, <a href="https://chrx97.com/challenge.html">CVPR BRIGHT Challenge ↗</a></p>
        </div>
        <div>
          <span class="date">2026</span>
          <p>Joined LIESMARS as a <strong>Hongyi Postdoctoral Fellow</strong></p>
        </div>
        <div>
          <span class="date">2026</span>
          <p>Released <a href="https://huggingface.co/datasets/jiepanli/GeoFlood-275">GeoFlood-275 ↗</a>, a global flood mapping benchmark</p>
        </div>
      </section>

      <section class="publications-section" id="publications">
        <div class="wrap section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">02 / PUBLICATIONS</p>
              <h2>Ideas, in <em>print.</em></h2>
            </div>
            ${link('View Google Scholar', scholarUrl)}
          </div>
          <div class="publication-tools" hidden>
            <div class="filters" role="group" aria-label="Filter publications">
${indent(filters.join('\n'), 14)}
            </div>
            <label class="search-label">
              <span class="sr-only">Search publications</span>
              <input type="search" id="paper-search" placeholder="Search title, author, year...">
            </label>
          </div>
          <p class="result-count" aria-live="polite">${papers.length} publications · newest first</p>
          <div id="paper-list">
${indent(publicationList, 12)}
          </div>
          <p id="empty-state" hidden>No publications match your search. Try another keyword.</p>
        </div>
      </section>

      <section class="wrap section" id="recognition">
        <div class="section-heading">
          <div>
            <p class="eyebrow">03 / RECOGNITION</p>
            <h2>Research put<br><em>to the test.</em></h2>
          </div>
          <p>Team achievements across international challenges in remote sensing and visual understanding.</p>
        </div>
        <div class="recognition-grid">
          <div>
            <h3 class="subheading">Selected challenge results</h3>
${indent(challengeList, 12)}
            <details class="more">
              <summary>More challenge results</summary>
${indent(moreChallenges.join('\n'), 14)}
            </details>
          </div>
          <div class="honors">
            <h3 class="subheading">Honors & funding</h3>
            <p class="honor-year">2026</p>
            <h4>Hubei Province Postdoctoral<br>Top-notch Talent Recruitment Program</h4>
            ${link('Program announcement', 'https://news.sciencenet.cn/htmlnews/2026/10/573327.shtm')}
            <p class="honor-year">2025</p>
            <h4>Top 10 Luojia Students of the Year</h4>
            <p>Wuhan University</p>
            <h4>Wang Zhizhuo Innovative Talent Scholarship</h4>
            <p>Extra Prize · Wuhan University</p>
            <details class="more">
              <summary>All honors</summary>
              <ul>
${indent(honors.join('\n'), 16)}
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section class="about-section" id="about-details">
        <div class="wrap section about-grid">
          <div>
            <p class="eyebrow">04 / BACKGROUND</p>
            <h2>A little<br><em>about me.</em></h2>
            <p>I joined the State Key Laboratory of Information Engineering in Surveying, Mapping and Remote Sensing (LIESMARS), Wuhan University, as a Hongyi Postdoctoral Fellow in June 2026.</p>
            <p>I am a member of the EVA Group, working with Prof. Liangpei Zhang and Prof. Wei He. My research connects deep learning with disaster studies and Earth observation.</p>
            ${link('ResearchGate', 'https://www.researchgate.net/profile/Jiepan-Li')}
          </div>
          <div>
            <h3 class="subheading">Experience & education</h3>
            <div class="experience">
              <span>2026 — Present</span>
              <h4>Hongyi Postdoctoral Fellow</h4>
              <p>LIESMARS, Wuhan University</p>
            </div>
            <div class="experience">
              <span>2020 — 2026</span>
              <h4>Ph.D. · Wuhan University</h4>
              <p>LIESMARS</p>
            </div>
            <div class="experience">
              <span>2016 — 2020</span>
              <h4>B.S. · Wuhan University</h4>
              <p>School of Electronic Information</p>
            </div>
            <h3 class="subheading service-heading">Academic service</h3>
            <p><strong>Conference reviewer</strong><br>NeurIPS · CVPR · ACM MM · AAAI</p>
            <details class="more">
              <summary>Journal reviewing</summary>
              <p>IEEE TPAMI, Remote Sensing of Environment, ISPRS Journal of Photogrammetry and Remote Sensing, IEEE TIP, IEEE TGRS, IEEE TCSVT, Knowledge-Based Systems, Pattern Recognition, IEEE JSTARS, IEEE GRSL, Discover Artificial Intelligence, Scientific Reports, Big Earth Data, IEEE Access, Smart Agricultural Technology, Measurement, Signal, Image and Video Processing, Frontiers.</p>
            </details>
          </div>
        </div>
      </section>

      <section class="wrap connect section">
        <p class="eyebrow">LET'S CONNECT</p>
        <h2>Better understanding.<br><em>Shared discoveries.</em></h2>
        <a class="email-large" href="mailto:jiepanli@whu.edu.cn">jiepanli@whu.edu.cn <span aria-hidden="true">↗</span></a>
        <p>Wuhan University · Wuhan, China</p>
      </section>
    </main>

    <footer class="wrap">
      <span>© 2026 Jiepan Li</span>
      <span>Earth observation. Human perspective.</span>
      <a href="#about">Back to top ↑</a>
    </footer>
  </body>
</html>
`;

fs.writeFileSync(new URL('index.html', base), html);
console.log(`Built ${papers.length} publications, ${contests.length} challenges, ${awards.length} honors.`);
