/**
 * purrpose.ir extras on top of the synced landing page (applied by sync-landing-ir.mjs,
 * safe to run twice):
 *  - top-nav and footer links to the food delivery proofs, the blog and the contact page;
 *  - the hero headline set as a justified block (three lines of equal width), its top
 *    lined up with the text beside it;
 *  - right under the showreel: the cats Purrpose has fed (framed portraits that open a page
 *    with each cat's feeding video) next to this month's help;
 *  - "street cats", not "shelter cats": that's where the food goes;
 *  - more pages: /deliveries (photos and videos of feedings, posted from the app's admin
 *    panel), /nazi and /nasnas (one fed cat each) and /contact (a form that lands in the
 *    admin panel).
 *
 *   node scripts/landing-ir-extras.mjs apps/landing-ir     (re-apply by hand)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FED_CATS, naziSVG, nasnasSVG, nextSVG } from './landing-ir-fed.mjs';

const SITE = 'https://purrpose.ir';
const BLOG = 'https://blog.purrpose.ir';
const APP = 'https://app.purrpose.ir';
const EMAIL = 'info@purrpose.ir';
const MARK = '<!--purrpose-ir-extras-->';

const ENAMAD =
  `<a class="enamad" referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=8506135&Code=HMRsXaxTeW3DlHIkUaJo7KnxhrOlZfae'>` +
  `<img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=8506135&Code=HMRsXaxTeW3DlHIkUaJo7KnxhrOlZfae' alt='' style='cursor:pointer' code='HMRsXaxTeW3DlHIkUaJo7KnxhrOlZfae'></a>`;

const NAV_LINKS = [
  ['/deliveries', 'مدارک غذارسانی', ''],
  [BLOG + '/', 'بلاگ', ' target="_blank" rel="noopener"'],
  ['/contact', 'ارتباط با ما', ''],
];

/** Shared by the home section and the two extra pages (served as /extras.css). */
const CSS = `
#fed{padding-block:30px 6px}
.x-fed{display:grid;grid-template-columns:1.3fr 1fr;gap:30px;align-items:center}
@media (max-width:900px){.x-fed{grid-template-columns:1fr;gap:18px}}
.x-cats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding:14px 0 54px}
@media (max-width:520px){.x-cats{gap:10px;padding-bottom:58px}}
.x-pc{position:relative;display:flex;flex-direction:column;color:inherit;text-decoration:none;outline:none;-webkit-tap-highlight-color:transparent}
.x-pc{container-type:inline-size}
.x-frame{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;background:#fff;border:2.5px solid var(--ink,#2b231f);border-radius:18px;box-shadow:5px 5px 0 var(--ink,#2b231f);padding:6.5cqw 6.5cqw 0;transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}
.x-pc:hover .x-frame,.x-pc:focus-visible .x-frame{transform:translateY(-5px) rotate(-1.2deg);box-shadow:7px 10px 0 var(--ink,#2b231f)}
.x-pc:nth-child(2):hover .x-frame,.x-pc:nth-child(2):focus-visible .x-frame{transform:translateY(-5px) rotate(1.2deg)}
.x-pc:focus-visible .x-frame{outline:3px solid var(--orange,#e28743);outline-offset:4px}
.x-clip{position:absolute;top:-4.5cqw;left:12%;width:9cqw;height:22cqw;z-index:2}
.x-file{display:flex;justify-content:flex-start;align-items:center;font-size:max(6.6cqw,10.5px);font-weight:700;color:var(--ink-soft,#5a4e48);line-height:1.4;margin:0 1cqw 4cqw}
.x-photo{position:relative;aspect-ratio:4/5;border:2px solid var(--ink,#2b231f);border-radius:3.5cqw;overflow:hidden;background:var(--bg,#e6edf2)}
.x-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,255,255,.35),transparent 45%);pointer-events:none}
.x-photo img,.x-photo svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.x-stamp{position:absolute;top:6%;left:5%;z-index:1;transform:rotate(-13deg);border:2px solid #b83b32;color:#b83b32;border-radius:2.5cqw;padding:.4cqw 3cqw 1cqw;font-size:max(7.4cqw,10px);font-weight:900;line-height:1.5;background:rgba(255,255,255,.72)}
.x-plate{display:flex;align-items:baseline;justify-content:space-between;gap:4px;padding:4.5cqw 1.5cqw 5.5cqw}
.x-plate b{font-size:13cqw;font-weight:900;line-height:1.25}
.x-plate span{font-size:max(7.2cqw,11px);color:var(--ink-soft,#5a4e48);white-space:nowrap}
.x-next .x-photo{background:#efe7d8;background-image:radial-gradient(rgba(43,35,31,.13) 1.5px,transparent 2px);background-size:9px 9px}
.x-next .x-plate b{color:var(--orange,#e28743)}
.x-peek{position:absolute;left:3%;right:3%;top:calc(100% - 24px);z-index:0;background:var(--ink,#2b231f);color:#fff;font-size:13px;font-weight:700;line-height:1.6;text-align:center;border-radius:0 0 14px 14px;padding:32px 10px 10px;transform:translateY(-48px);opacity:0;transition:transform .4s cubic-bezier(.34,1.56,.64,1),opacity .2s;pointer-events:none}
.x-pc:hover .x-peek,.x-pc:focus-visible .x-peek{transform:none;opacity:1}
.x-peek .t{display:inline}.x-peek .s{display:none}
@media (hover:none){.x-peek{transform:none;opacity:1;font-size:12px;padding:30px 4px 8px;white-space:nowrap}.x-peek .t{display:none}.x-peek .s{display:inline}}
@media (hover:none) and (max-width:520px){.x-peek{font-size:11px;left:0;right:0}}
@media (prefers-reduced-motion:reduce){.x-frame,.x-peek{transition:none}}
.x-card{background:var(--paper-raised,#fff);border:2.5px solid var(--ink,#2b231f);border-radius:22px;box-shadow:5px 5px 0 var(--ink,#2b231f);padding:22px 22px 18px}
.x-card h3{font-size:24px;margin:0 0 4px;line-height:1.5}
.x-card .x-sub{color:var(--ink-soft,#5a4e48);margin:0 0 14px;font-size:15px}
.x-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.x-stat{border:2px solid var(--ink,#2b231f);border-radius:16px;padding:14px 8px 10px;text-align:center;background:var(--paper-tint,#fdfbf7)}
.x-stat .x-ico{font-size:28px;line-height:1}
.x-stat b{display:block;font-size:34px;font-weight:900;line-height:1.3;margin-top:4px}
.x-stat span{display:block;font-size:13.5px;color:var(--ink-soft,#5a4e48);line-height:1.5}
.x-total{margin:14px 0 6px;font-size:14.5px;color:var(--ink-soft,#5a4e48);line-height:1.9}
.x-link{display:inline-flex;gap:6px;align-items:center;font-weight:700;color:var(--ink,#2b231f);text-decoration:none;border-bottom:2px solid var(--orange,#e28743);padding-bottom:1px}
.x-empty{color:var(--ink-soft,#5a4e48);font-size:15px;padding:14px 4px}
.x-skel{height:46px;border-radius:14px;background:linear-gradient(90deg,#f3ede2,#faf6ef,#f3ede2);background-size:200% 100%;animation:xsk 1.2s infinite}
@keyframes xsk{to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.x-skel{animation:none}}
`;

/** Header, footer and page styles of the extra pages (the home page has its own). */
const PAGE_CSS = `
@font-face{font-family:"Anjoman";src:url("/fonts/Anjoman-Regular.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Anjoman";src:url("/fonts/Anjoman-Medium.woff2") format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:"Anjoman";src:url("/fonts/Anjoman-Bold.woff2") format("woff2");font-weight:700;font-display:swap}
@font-face{font-family:"Anjoman";src:url("/fonts/Anjoman-Black.woff2") format("woff2");font-weight:900;font-display:swap}
:root{--paper:#fbf8f1;--paper-raised:#fff;--paper-warm:#f5efe0;--paper-tint:#fdfbf7;--ink:#2b231f;--ink-soft:#5a4e48;--ink-faint:#8e7f78;--orange:#e28743;--stamp-red:#b83b32;--green:#4e8752}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16.5px/1.9 Anjoman,Tahoma,sans-serif}
a{color:inherit}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
.xp-nav{position:sticky;top:0;z-index:10;background:var(--paper);border-bottom:2px solid var(--ink)}
.xp-nav .wrap{display:flex;align-items:center;gap:14px;min-height:64px;flex-wrap:wrap}
.xp-logo{display:flex;align-items:center;gap:9px;font-weight:900;font-size:22px;text-decoration:none}
.xp-logo img{width:36px;height:36px;border-radius:10px;border:2px solid var(--ink)}
.xp-links{display:flex;gap:4px;margin-inline-start:auto;align-items:center;flex-wrap:wrap}
.xp-links a{text-decoration:none;font-weight:500;font-size:15px;padding:6px 11px;border-radius:10px}
.xp-links a:hover,.xp-links a[aria-current=page]{background:rgba(226,135,67,.18)}
.xp-btn{display:inline-flex;align-items:center;gap:8px;font:700 15.5px/1 Anjoman,Tahoma,sans-serif;padding:12px 20px;border:2.5px solid var(--ink);border-radius:14px;background:var(--orange);color:#fff;text-decoration:none;box-shadow:3px 3px 0 var(--ink);cursor:pointer;transition:transform .12s,box-shadow .12s}
.xp-btn:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--ink)}
.xp-btn[disabled]{opacity:.6;cursor:default}
.xp-nav .xp-btn{padding:9px 14px;font-size:14.5px}
@media (max-width:700px){.xp-links{order:3;width:100%;justify-content:center;margin:0 0 6px}.xp-links a{font-size:14px;padding:4px 8px}.xp-nav .xp-btn{margin-inline-start:auto}}
.xp-hero{padding:46px 0 10px}
.xp-hero .eyebrow{color:var(--stamp-red);font-weight:700;font-size:17px}
.xp-hero h1{font-size:clamp(32px,5vw,52px);font-weight:900;line-height:1.35;margin:4px 0 10px}
.xp-hero p{font-size:18px;color:var(--ink-soft);max-width:60ch;margin:0}
main{padding-bottom:60px}
footer.xp-foot{border-top:2px solid var(--ink);padding:24px 0 34px;color:var(--ink-soft);font-size:14px}
footer.xp-foot .wrap{display:flex;gap:16px;flex-wrap:wrap;align-items:center;justify-content:space-between}
footer.xp-foot nav{display:flex;gap:14px;flex-wrap:wrap}
footer.xp-foot a{text-decoration:none}
footer .enamad{display:inline-flex;line-height:0}footer .enamad img{height:56px;width:auto;display:block}
.xp-field{display:grid;gap:6px;margin-bottom:16px}
.xp-field>span{font-weight:700;font-size:15px}
.xp-field input,.xp-field textarea{font:inherit;width:100%;border:2px solid var(--ink);border-radius:14px;padding:11px 14px;background:var(--paper-tint);color:var(--ink);transition:background .15s,box-shadow .15s}
.xp-field input:focus,.xp-field textarea:focus{outline:none;background:#fff4ea;box-shadow:0 0 0 4px rgba(232,129,58,.28)}
.xp-field textarea{min-height:150px;resize:vertical}
.xp-kinds{display:flex;gap:8px;flex-wrap:wrap}
.xp-kinds label{cursor:pointer}
.xp-kinds label{position:relative}.xp-kinds input{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px;margin:0;inset:0}
.xp-kinds span{display:inline-block;border:2px solid var(--ink);border-radius:999px;padding:5px 16px;font-weight:500;background:var(--paper-raised)}
.xp-kinds input:checked+span{background:rgba(226,135,67,.22);box-shadow:2px 2px 0 var(--ink)}
.xp-kinds input:focus-visible+span{box-shadow:0 0 0 4px rgba(232,129,58,.35)}
.xp-hp{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;margin:-1px;padding:0;border:0}
.xp-err{color:var(--stamp-red);font-weight:500;margin:4px 0 12px}
.xp-thanks{text-align:center;padding:30px 10px}
.xp-thanks .big{font-size:54px;line-height:1}
.xp-thanks h2{font-size:26px;font-weight:900;margin:10px 0 6px}
.xp-thanks p{color:var(--ink-soft);margin:0}
.xp-contact{display:grid;grid-template-columns:1.25fr .75fr;gap:26px;align-items:start;margin-top:26px}
@media (max-width:860px){.xp-contact{grid-template-columns:1fr}}
.xp-side p{margin:0 0 10px;color:var(--ink-soft)}
.xp-side a{font-weight:700}
.xp-posts{display:grid;gap:26px;margin-top:26px}
.xp-post .x-sub{margin-bottom:10px}
.xp-post h2{font-size:24px;font-weight:900;margin:0;line-height:1.5}
.xp-meta{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}
.xp-meta span{border:1.5px solid var(--ink);border-radius:999px;padding:1px 12px;font-size:13.5px;background:var(--paper-tint)}
.xp-meta .xp-sum{background:#fff1d6;border-color:#e6b04f;font-weight:700}
.xp-post p.cap{white-space:pre-wrap;margin:0 0 12px;color:var(--ink-soft)}
.xp-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.xp-gallery button,.xp-gallery video{width:100%;aspect-ratio:1;border:2px solid var(--ink);border-radius:14px;overflow:hidden;padding:0;background:var(--paper-warm);cursor:zoom-in;display:block;object-fit:cover}
.xp-gallery img{width:100%;height:100%;object-fit:cover;display:block}
.xp-gallery video{cursor:auto;background:#000}
.xp-box{position:fixed;inset:0;z-index:50;background:rgba(30,24,20,.82);display:none;place-items:center;padding:18px;cursor:zoom-out}
.xp-box.on{display:grid}
.xp-box img{max-width:100%;max-height:90vh;border-radius:14px;border:3px solid var(--paper)}
.xp-cta{margin-top:30px;text-align:center}
.x-back{display:block;width:max-content;font-weight:700;text-decoration:none;margin-bottom:8px;color:var(--ink-soft)}
.xp-cat{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:34px;align-items:start;margin-top:26px}
@media (max-width:760px){.xp-cat{grid-template-columns:1fr}}
.xp-player{border:3px solid var(--ink);border-radius:22px;box-shadow:6px 6px 0 var(--ink);overflow:hidden;background:#000;aspect-ratio:9/16;max-height:78vh;margin-inline:auto;width:100%}
.xp-player video{width:100%;height:100%;object-fit:cover;display:block}
.xp-catside{display:grid;gap:18px;align-content:start;justify-items:start}
.xp-catcard{width:min(240px,62vw)}
.xp-facts{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:460px}
.xp-facts div{border:2px solid var(--ink);border-radius:14px;background:var(--paper-raised);padding:8px 14px}
.xp-facts dt{font-size:13px;color:var(--ink-soft)}
.xp-facts dd{margin:0;font-weight:900;font-size:19px}
.xp-firstcats{display:grid;grid-template-columns:repeat(2,minmax(0,200px));gap:18px;padding-bottom:50px}
`;

function navLinksHtml(current) {
  return NAV_LINKS.map(([href, label, extra]) => `<a href="${href}"${extra}${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

function shell({ title, description, canonical, current, jsonLd, body, script }) {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:site_name" content="پرپس">
<meta property="og:type" content="website">
<meta property="og:locale" content="fa_IR">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/og-fa.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fbf8f1">
<link rel="icon" href="/icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="shortcut icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="پرپس">
<link rel="preload" href="/fonts/Anjoman-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/extras.css">
<style>${PAGE_CSS}</style>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<header class="xp-nav"><div class="wrap">
  <a class="xp-logo" href="/"><img src="/icons/icon-192.png" alt="" width="36" height="36">پرپس</a>
  <nav class="xp-links" aria-label="منو"><a href="/">صفحه‌ی اصلی</a>${navLinksHtml(current)}</nav>
  <a class="xp-btn" href="${APP}">ورود به اپ ←</a>
</div></header>
<main>${body}</main>
<footer class="xp-foot"><div class="wrap">
  <nav aria-label="پایین صفحه"><a href="/">پرپس</a>${navLinksHtml(current)}<a href="${APP}">ورود به اپ</a></nav>
  <span>© ۲۰۲۶ پرپس · کارتو انجام بده. وگرنه یه گربه رو سیر کن.</span>
  ${ENAMAD}
</div></footer>
<script>${script}</script>
</body>
</html>
`;
}

const FA_NUM = `function faN(n){return Number(n||0).toLocaleString('fa-IR')}`;

const CLIP_SVG = `<svg class="x-clip" viewBox="0 0 22 52" aria-hidden="true"><path d="M7 18 V40 a4 4 0 0 0 8 0 V10 a7 7 0 0 0 -14 0 V42 a10 10 0 0 0 20 0 V18" fill="none" stroke="#8e8a86" stroke-width="2.6" stroke-linecap="round"/></svg>`;

/** A fed cat's framed "personnel photo". On the home page it opens the cat's page. */
export function catCard(c, { link = true } = {}) {
  const inner = `<div class="x-frame">${CLIP_SVG}
      <span class="x-file">پرونده‌ی ${c.file}</span>
      <div class="x-photo" style="--bg:${c.bg}"><img src="/img/fed-${c.id}.svg" alt="${c.name}، گربه‌ی خیابونی، با یه کنسرو غذا" width="184" height="230"><span class="x-stamp">سیر شد</span></div>
      <div class="x-plate"><b>${c.name}</b><span>${c.age}</span></div>
    </div>`;
  if (!link) return `<div class="x-pc x-static">${inner}</div>`;
  return `<a class="x-pc" href="/${c.id}" aria-label="${c.name}: دیدن ویدیوی غذارسانی">${inner}
    <span class="x-peek" aria-hidden="true"><span class="t">برای مشاهده غذارسانی کلیک کنید.</span><span class="s">دیدن غذارسانی ▸</span></span></a>`;
}

const NEXT_CARD = `<a class="x-pc x-next" href="${APP}" aria-label="گربه‌ی بعدی رو تو سیر کن! ورود به اپ">
    <div class="x-frame">${CLIP_SVG}
      <span class="x-file">پرونده‌ی ۰۰۳</span>
      <div class="x-photo">__NEXT_SVG__</div>
      <div class="x-plate"><b>؟</b><span>؟ ساله</span></div>
    </div></a>`;

const MONTH_CARD = `
      <div class="x-card x-month">
        <h3 id="x-month-title">🐾 کمک‌های این ماه</h3>
        <p class="x-sub">غذای قرارهایی که انجام نشدن، برای گربه‌های خیابونی</p>
        <div class="x-stats">
          <div class="x-stat"><div class="x-ico">🥫</div><b id="x-meals">—</b><span>کنسرو</span></div>
          <div class="x-stat"><div class="x-ico">🍚</div><b id="x-dry">—</b><span>کیلو غذای خشک</span></div>
          <div class="x-stat"><div class="x-ico">🩺</div><b id="x-vet">—</b><span>ویزیت دامپزشک</span></div>
        </div>
        <p class="x-total" id="x-total"></p>
        <a class="x-link" href="/deliveries">همه‌ی غذارسانی‌ها ←</a>
      </div>`;

const FED_SECTION = `
  <section id="fed" class="wrap" aria-labelledby="fed-title">
    <div class="sec-head">
      <span class="eyebrow">غذارسانی‌ها</span>
      <h2 id="fed-title">گربه‌هایی که با پرپس سیر شدن.</h2>
      <p>غذایی که از قرارهای نیمه‌کاره به گربه‌های خیابونی رسیده. روی هر گربه بزن تا ویدیوی غذارسانیش رو ببینی.</p>
    </div>
    <div class="x-fed">
      <div class="x-cats">
        ${FED_CATS.map(c => catCard(c)).join('\n        ')}
        ${NEXT_CARD.replace('__NEXT_SVG__', nextSVG())}
      </div>${MONTH_CARD}
    </div>
  </section>
`;

/** This month's help (the numbers come from the app's own records). */
const FED_SCRIPT = `
<script>
(function(){
  ${FA_NUM}
  var m=document.getElementById('x-meals');if(!m)return;
  fetch('/api/v1/public/site').then(function(r){return r.ok?r.json():null}).then(function(d){
    if(!d)return;
    document.getElementById('x-month-title').textContent='🐾 کمک‌های '+d.month.name;
    m.textContent=faN(d.month.meals);
    document.getElementById('x-dry').textContent=faN(d.month.dryFood);
    document.getElementById('x-vet').textContent=faN(d.month.vetCare);
    var t=d.total;document.getElementById('x-total').textContent='از اول تا حالا: '+faN(t.meals)+' کنسرو، '+faN(t.dryFood)+' کیلو غذای خشک و '+faN(t.vetCare)+' ویزیت دامپزشک · '+faN(t.pactsKept)+' قرار انجام‌شده.';
  }).catch(function(){});
})();
</script>
`;

/**
 * The hero headline as a justified block: every line is sized so its ink is exactly as wide
 * as the column, the lines are stacked with equal gaps, and the block's first ink line sits
 * level with the first line of the text beside it. Re-done on resize.
 */
const HERO_CSS = `<style>
.hero-top{align-items:start}
.hero h1.x-just{position:relative;margin:0}
.hero h1.x-just .xl{display:block;white-space:nowrap}
.hero h1.x-just .xl.o{color:var(--orange)}
.hero h1.x-just.x-fit .xl{position:absolute;right:0;top:0;line-height:1}
.hero h1.x-just:not(.x-fit){visibility:hidden}
</style><noscript><style>.hero h1.x-just:not(.x-fit){visibility:visible}</style></noscript>`;

const HERO_SCRIPT = `
<script>
(function(){
  var h=document.querySelector('.hero h1.x-just');if(!h)return;
  var side=document.querySelector('.hero .hero-side');
  var lines=[].slice.call(h.querySelectorAll('.xl'));
  var cx=document.createElement('canvas').getContext('2d');
  // Sets every line so its ink is W wide, stacked with equal gaps; returns the block's ink height.
  function layout(W){
    var cs=getComputedStyle(h),fam=cs.fontFamily,wt=cs.fontWeight||'900',gap=W*0.035,y=0;
    lines.forEach(function(el){
      cx.font=wt+' 100px '+fam;cx.direction='rtl';cx.textAlign='right';cx.textBaseline='alphabetic';
      var m=cx.measureText(el.textContent);
      var k=W/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),fs=100*k;
      var A=m.fontBoundingBoxAscent*k,D=m.fontBoundingBoxDescent*k,base=(fs-(A+D))/2+A;
      el.style.fontSize=fs+'px';
      el.style.right=(m.actualBoundingBoxRight*k)+'px';
      el.style.top=(y+m.actualBoundingBoxAscent*k-base)+'px';
      y+=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)*k+gap;
    });
    h.style.height=(y-gap)+'px';
    h.classList.add('x-fit');
    return y-gap;
  }
  // Where the ink of a text block's first / last line starts / ends, in page coordinates.
  function inkEdge(el,last){
    var st=getComputedStyle(el),f=parseFloat(st.fontSize),lh=parseFloat(st.lineHeight)||f*1.8;
    cx.font=(st.fontWeight||400)+' '+f+'px '+st.fontFamily;cx.direction='rtl';cx.textAlign='right';
    var words=el.textContent.trim().split(/\\s+/),m=cx.measureText((last?words.slice(-2):words.slice(0,5)).join(' '));
    var lead=(lh-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2,r=el.getBoundingClientRect();
    return last?r.bottom-lead-m.fontBoundingBoxDescent+m.actualBoundingBoxDescent:r.top+lead+m.fontBoundingBoxAscent-m.actualBoundingBoxAscent;
  }
  function fit(){
    h.style.marginTop='';h.style.width='';if(side)side.style.marginTop='';
    var col=h.clientWidth;if(!col)return;
    var twoCols=side&&getComputedStyle(h.parentNode).gridTemplateColumns.trim().split(/\\s+/).length>1;
    if(!twoCols){layout(col);return}
    // Two columns: the block is exactly as tall as the text beside it, top and bottom.
    var first=side.querySelector('p'),texts=side.querySelectorAll('p'),lastP=texts[texts.length-1];
    var top=inkEdge(first,false),bottom=inkEdge(lastP,true);
    var H0=layout(col),W=Math.min(col,col*(bottom-top)/H0);
    h.style.width=W+'px';h.style.marginInlineStart='0';
    layout(W);
    var d=top-h.getBoundingClientRect().top;
    if(d>0)h.style.marginTop=d+'px';else side.style.marginTop=(-d)+'px';
  }
  var raf=0;function later(){cancelAnimationFrame(raf);raf=requestAnimationFrame(fit)}
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){fit();setTimeout(fit,400)});
  addEventListener('resize',later);
})();
</script>
`;

const HERO_H1_OLD = /<h1>انجامش بده،<br><span class="feed">یا یه گربه رو سیر کن\.<svg[\s\S]*?<\/svg><\/span><\/h1>/;
const HERO_H1 =
  '<h1 class="x-just" aria-label="انجامش بده، یا یه گربه رو سیر کن."><span class="xl">انجامش بده،</span><span class="xl o">یا یه گربه</span><span class="xl o">رو سیر کن.</span></h1>';

/** purrpose.ir's own wording for the download paragraph (Android from Bazaar or as an APK). */
const GET_FA_FROM = 'لازم نیست چیزی دانلود کنی. پرپس رو تو مرورگرت باز کن، به صفحه‌ی اصلی گوشیت اضافه‌ش کن و یه اتاق انتخاب کن: یه قرار، اتاق تمرکز یا یه پرونده برای کارآگاه.';
const GET_FA_TO = 'روی اندروید پرپس رو از کافه‌بازار بگیر یا فایلش رو مستقیم دانلود کن. روی آیفون و کامپیوتر هم توی مرورگر کار می‌کنه و می‌تونی به صفحه‌ی اصلی گوشیت اضافه‌ش کنی. بعد یه اتاق انتخاب کن: یه قرار، اتاق تمرکز یا یه پرونده برای کارآگاه.';

export function addExtras(html) {
  if (html.includes(MARK)) return html;
  const must = (re, label) => {
    if (!re.test(html)) throw new Error(`Landing changed: could not find ${label}. Update scripts/landing-ir-extras.mjs.`);
  };
  // Top nav: three more links. On phones the section links are hidden; these stay, on a second row.
  must(/<nav class="nav-links" aria-label="Main">[\s\S]*?<\/nav>/, 'the top nav');
  html = html.replace(/(<nav class="nav-links" aria-label="Main">[\s\S]*?)(\s*<\/nav>)/, (_, a, b) =>
    `${a}\n      ${NAV_LINKS.map(([href, label, extra]) => `<a class="nav-x" href="${href}"${extra}>${label}</a>`).join('\n      ')}${b}`,
  );
  // Footer nav.
  must(/<nav aria-label="Footer">[\s\S]*?<\/nav>/, 'the footer nav');
  html = html.replace(/(<nav aria-label="Footer">[\s\S]*?)(<\/nav>)/, (_, a, b) =>
    `${a}${NAV_LINKS.map(([href, label, extra]) => `<a href="${href}"${extra}>${label}</a>`).join('')}${b}`,
  );
  // Hero headline: a justified block, no underline.
  must(HERO_H1_OLD, 'the hero headline');
  html = html.replace(HERO_H1_OLD, HERO_H1);
  // The fed cats + this month's help, right under the showreel.
  must(/\n\s*<div class="marquee"/, 'the marquee under the showreel');
  html = html.replace(/(\n\s*)<div class="marquee"/, `${FED_SECTION}$1<div class="marquee"`);
  // The food goes to street cats.
  html = html.replaceAll('گربه‌های پناهگاه', 'گربه‌های خیابونی');
  if (html.includes(GET_FA_FROM)) html = html.replace(GET_FA_FROM, GET_FA_TO);
  html = html.replace(
    '</head>',
    `<link rel="stylesheet" href="/extras.css">\n<style>.nav-links a.nav-x{white-space:nowrap}@media (max-width:820px){.nav .wrap{flex-wrap:wrap;row-gap:2px}.nav-links{order:3;width:100%;margin:0;justify-content:center;gap:18px;padding-bottom:6px}.nav-links a.nav-x{display:inline-block!important;font-size:14px}}</style>\n${HERO_CSS}\n${MARK}\n</head>`,
  );
  html = html.replace('</body>', `${FED_SCRIPT}${HERO_SCRIPT}</body>`);
  return html;
}

const CONTACT_BODY = `
<div class="wrap">
  <section class="xp-hero">
    <span class="eyebrow">ارتباط با ما</span>
    <h1>سلام! بنویس، می‌خونیم.</h1>
    <p>پناهگاه هستی و می‌خوای غذا به گربه‌هات برسه؟ از پرپس سؤال یا پیشنهادی داری؟ این فرم مستقیم به تیم پرپس می‌رسه.</p>
  </section>
  <div class="xp-contact">
    <div class="x-card" id="xp-form-card">
      <form id="xp-form" novalidate>
        <div class="xp-field"><span>چه کسی هستی؟</span>
          <div class="xp-kinds" role="radiogroup" aria-label="نوع پیام">
            <label><input type="radio" name="kind" value="shelter"><span>🏠 پناهگاه</span></label>
            <label><input type="radio" name="kind" value="user" checked><span>🙋 کاربر پرپس</span></label>
            <label><input type="radio" name="kind" value="other"><span>✉️ سایر</span></label>
          </div>
        </div>
        <label class="xp-field"><span>نام</span><input name="name" autocomplete="name" required minlength="2" maxlength="80" placeholder="نام شما یا نام پناهگاه"></label>
        <label class="xp-field"><span>ایمیل</span><input name="email" type="email" dir="ltr" autocomplete="email" required maxlength="160" placeholder="you@example.com"></label>
        <label class="xp-field"><span>پیام</span><textarea name="message" required minlength="5" maxlength="3000" placeholder="پیامت رو اینجا بنویس…"></textarea></label>
        <label class="xp-hp" aria-hidden="true">وب‌سایت<input name="website" tabindex="-1" autocomplete="off"></label>
        <p class="xp-err" id="xp-err" role="alert" hidden></p>
        <button class="xp-btn" type="submit" id="xp-send">فرستادن پیام ←</button>
      </form>
    </div>
    <aside class="xp-side">
      <div class="x-card">
        <h3>راه‌های دیگه</h3>
        <p>ایمیل: <a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a></p>
        <p>پیام‌ها رو معمولاً تا دو روز کاری جواب می‌دیم.</p>
        <p>پناهگاه‌ها: اسم پناهگاه، شهر و تعداد تقریبی گربه‌ها رو هم بنویسید تا زودتر هماهنگ کنیم.</p>
      </div>
    </aside>
  </div>
</div>`;

const CONTACT_SCRIPT = `
(function(){
  var f=document.getElementById('xp-form'),err=document.getElementById('xp-err'),btn=document.getElementById('xp-send');
  function show(m){err.textContent=m;err.hidden=!m}
  f.addEventListener('submit',function(e){
    e.preventDefault();show('');
    var d={name:f.name.value.trim(),email:f.email.value.trim(),message:f.message.value.trim(),kind:(f.querySelector('input[name=kind]:checked')||{}).value||'other',website:f.website.value};
    if(d.name.length<2)return show('اسمت رو بنویس.');
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(d.email))return show('ایمیل درست به نظر نمی‌رسه.');
    if(d.message.length<5)return show('چند کلمه بنویس.');
    btn.disabled=true;btn.textContent='در حال فرستادن…';
    fetch('/api/v1/public/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){
        if(r.ok){document.getElementById('xp-form-card').innerHTML='<div class="xp-thanks"><div class="big">💌</div><h2>ممنون، نظر شما ثبت شد.</h2><p>به‌زودی به شما برمی‌گردیم.</p></div>';return}
        show(r.status===429?'پیام‌های زیادی فرستادی. کمی بعد دوباره امتحان کن.':'یه جای فرم درست نیست. دوباره نگاهش کن.');
        btn.disabled=false;btn.textContent='فرستادن پیام ←';
      })
      .catch(function(){show('ارتباط برقرار نشد. اینترنتت رو چک کن و دوباره بفرست.');btn.disabled=false;btn.textContent='فرستادن پیام ←'});
  });
})();`;

const DELIVERIES_BODY = `
<div class="wrap">
  <section class="xp-hero">
    <span class="eyebrow">مدارک غذارسانی</span>
    <h1>غذاها واقعاً به گربه‌ها می‌رسه.</h1>
    <p>هر بار که غذای قرارهای انجام‌نشده رو به گربه‌های خیابونی می‌رسونیم، عکس و ویدیوش رو اینجا می‌ذاریم. شفاف، بدون اغراق.</p>
  </section>
  <div class="xp-posts">
    <div class="xp-posts" id="xp-posts"></div>
    <article class="x-card xp-post" id="first">
      <h2>اولین غذارسانی: نازی و نسناس</h2>
      <div class="xp-meta"><span>🐾 گربه‌های خیابونی</span><span>📅 آذر ۱۴۰۵</span><span class="xp-sum">۱ کنسرو</span></div>
      <p class="cap">اولین گربه‌هایی که با پرپس سیر شدن: نازی، یه‌ساله با چشم‌های درشت، و نسناس، دوساله. روی هر کدوم بزن تا ویدیوی کاملش رو ببینی.</p>
      <div class="xp-firstcats">__FED_CARDS__</div>
    </article>
  </div>
  <div class="xp-cta"><a class="xp-btn" href="/contact">پناهگاه هستید؟ با ما در تماس باشید ←</a></div>
</div>
<div class="xp-box" id="xp-box" role="dialog" aria-label="عکس بزرگ"><img alt=""></div>`;

const DELIVERIES_SCRIPT = `
(function(){
  ${FA_NUM}
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var fmt=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tehran'});
  var box=document.getElementById('xp-box'),boxImg=box.querySelector('img');
  box.addEventListener('click',function(){box.classList.remove('on')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')box.classList.remove('on')});
  var P=document.getElementById('xp-posts');
  P.addEventListener('click',function(e){var b=e.target.closest('button[data-src]');if(!b)return;boxImg.src=b.getAttribute('data-src');box.classList.add('on')});
  fetch('/api/v1/public/deliveries').then(function(r){return r.ok?r.json():null}).then(function(d){
    if(!d||!d.deliveries.length){P.remove();return}
    P.innerHTML=d.deliveries.map(function(p){
      var media=p.media.map(function(m){
        return m.type.indexOf('video/')===0
          ?'<video src="'+m.url+'" controls playsinline preload="metadata"></video>'
          :'<button type="button" data-src="'+m.url+'" aria-label="بزرگ‌تر"><img src="'+m.url+'" alt="'+esc(p.title)+'" loading="lazy"></button>';
      }).join('');
      return '<article class="x-card xp-post"><h2>'+esc(p.title)+'</h2><div class="xp-meta">'+
        (p.shelter?'<span>🏠 '+esc(p.shelter)+'</span>':'')+'<span>📅 '+fmt.format(new Date(p.deliveredAt))+'</span>'+
        (p.summary?'<span class="xp-sum">'+esc(p.summary)+'</span>':'')+'</div>'+
        (p.caption?'<p class="cap">'+esc(p.caption)+'</p>':'')+
        (media?'<div class="xp-gallery">'+media+'</div>':'')+'</article>';
    }).join('');
  }).catch(function(){P.remove()});
})();`;

/** One fed cat: its feeding video (no sound), its portrait and a few facts. */
function catPage(c, other) {
  return `
<div class="wrap">
  <section class="xp-hero">
    <a class="x-back" href="/#fed">→ برگشت</a>
    <span class="eyebrow">غذارسانی · پرونده‌ی ${c.file}</span>
    <h1>${c.name} سیر شد.</h1>
    <p>${c.story}</p>
  </section>
  <div class="xp-cat">
    <div class="xp-player"><video src="/media/${c.id}.mp4" poster="/media/${c.id}.jpg" autoplay muted loop playsinline controls preload="auto" aria-label="ویدیوی غذا خوردن ${c.name}"></video></div>
    <aside class="xp-catside">
      <div class="xp-catcard">${catCard(c, { link: false })}</div>
      <dl class="xp-facts">
        <div><dt>اسم</dt><dd>${c.name}</dd></div>
        <div><dt>سن</dt><dd>${c.age}</dd></div>
        <div><dt>نشونی</dt><dd>${c.note}</dd></div>
        <div><dt>غذا</dt><dd>کنسرو گربه</dd></div>
      </dl>
      <a class="xp-btn" href="${APP}">گربه‌ی بعدی رو تو سیر کن ←</a>
      <a class="x-link" href="/${other.id}">${other.name} رو هم ببین ←</a>
    </aside>
  </div>
</div>`;
}

export function writeExtraPages(out) {
  writeFileSync(path.join(out, 'extras.css'), CSS.trim() + '\n');
  writeFileSync(path.join(out, 'img', 'fed-nazi.svg'), naziSVG());
  writeFileSync(path.join(out, 'img', 'fed-nasnas.svg'), nasnasSVG());
  const [nazi, nasnas] = FED_CATS;
  for (const [c, other] of [[nazi, nasnas], [nasnas, nazi]]) {
    writeFileSync(
      path.join(out, `${c.id}.html`),
      shell({
        title: `${c.name} سیر شد · غذارسانی پرپس`,
        description: `${c.name}، گربه‌ی خیابونی ${c.age}، با غذای قرارهای انجام‌نشده‌ی کاربران پرپس سیر شد. ویدیوی غذارسانی رو ببین.`,
        canonical: `${SITE}/${c.id}`,
        current: '/deliveries',
        jsonLd: { '@context': 'https://schema.org', '@type': 'VideoObject', name: `${c.name} سیر شد`, description: `ویدیوی غذا خوردن ${c.name}، گربه‌ی خیابونی ${c.age}، با غذای پرپس.`, thumbnailUrl: `${SITE}/media/${c.id}.jpg`, contentUrl: `${SITE}/media/${c.id}.mp4`, uploadDate: '2026-11-26', inLanguage: 'fa' },
        body: catPage(c, other),
        script: '',
      }),
    );
  }
  writeFileSync(
    path.join(out, 'contact.html'),
    shell({
      title: 'ارتباط با ما · پرپس',
      description: 'با تیم پرپس در تماس باشید: پناهگاه‌های گربه، کاربران و همکاران. پیام شما مستقیم به ما می‌رسه.',
      canonical: `${SITE}/contact`,
      current: '/contact',
      jsonLd: { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'ارتباط با پرپس', url: `${SITE}/contact`, inLanguage: 'fa', about: { '@type': 'Organization', name: 'پرپس', url: `${SITE}/`, email: EMAIL } },
      body: CONTACT_BODY,
      script: CONTACT_SCRIPT,
    }),
  );
  writeFileSync(
    path.join(out, 'deliveries.html'),
    shell({
      title: 'مدارک غذارسانی به گربه‌های خیابونی · پرپس',
      description: 'عکس و ویدیوی غذاهایی که از قرارهای انجام‌نشده‌ی کاربران پرپس به گربه‌های خیابونی رسیده.',
      canonical: `${SITE}/deliveries`,
      current: '/deliveries',
      jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'مدارک غذارسانی پرپس', url: `${SITE}/deliveries`, inLanguage: 'fa', isPartOf: { '@type': 'WebSite', name: 'پرپس', url: `${SITE}/` } },
      body: DELIVERIES_BODY.replace('__FED_CARDS__', FED_CATS.map(c => catCard(c)).join('')),
      script: DELIVERIES_SCRIPT,
    }),
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = path.resolve(process.argv[2] ?? 'apps/landing-ir');
  const file = path.join(out, 'index.html');
  writeFileSync(file, addExtras(readFileSync(file, 'utf8')));
  writeExtraPages(out);
  console.log('updated', out);
}
