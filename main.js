// Always open at the top (home) on load or refresh, even if the address has #section in it
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
window.scrollTo(0, 0);
addEventListener('load', () => window.scrollTo(0, 0));

// ---------- Data ----------
// Work grid: client (bold), type of video (right), one line on the work.
// AI marquee above shows only the type of video, no client names.
// v: true = vertical 9:16. "result": add a real result when you have one, it replaces the note.
const V = (id, client, title, note, v=false, result="") => ({id, client, title, note, v, result});

const TABS = [
  {key:"featured", label:"Featured", items:[
    V("saas-nexus","Nexus","SaaS Launch Campaign","Dashboard UI, 3D Product Shot, Teaser"),
    V("saas-promo","Calmly","SaaS Product Promo","From chaos to focus in 27 seconds"),
    V("futuri-saas","Futuri","SaaS Explainer Video","3D UI, kinetic type, product story"),
    V("stocklift-google","StockLift","Google Ad Video","App launch ad for Google campaigns"),
    V("pietra-film","Pietra","Cinematic Launch Video","AI-powered video, refined by hand"),
    V("vertikal","Vertikal RMS","Product Promo","B2B compliance software, explained"),
    V("contentcloud","Content Cloud","Product Teaser","Fast UI walkthrough"),
    V("futuribooks","Futuri Books","Launch Ad","Problem to solution with real product screens"),
  ]},
  {key:"saas", label:"SaaS explainer", items:[
    V("saas-nexus","Nexus","SaaS Launch Campaign","Dashboard UI, 3D Product Shot, Teaser"),
    V("saas-promo","Calmly","SaaS Product Promo","From chaos to focus in 27 seconds"),
    V("futuri-saas","Futuri","SaaS Explainer Video","3D UI, kinetic type, product story"),
    V("futuribooks","Futuri Books","Launch Ad","Problem to solution with real product screens"),
    V("contentcloud","Content Cloud","Product Teaser","Fast UI walkthrough"),
    V("vertikal","Vertikal RMS","Product Promo","B2B compliance software, explained"),
    V("eh-campaign","GavanGraham","Campaign Video","E-House engineering campaign"),
    V("stocklift-google","StockLift","Google Ad Video","App launch ad for Google campaigns"),
  ]},
  {key:"aiads", label:"AI ads & UGC", items:[
    V("uw-ugc-couch","u-wellness","IV From My Couch","AI UGC ad",true),
    V("uw-normal","u-wellness","Normal Isn't a Plan","Motion ad",true),
    V("uw-influencer","u-wellness","Honest Take","AI creator review",true),
    V("uw-december","u-wellness","Your December Calendar","Motion ad",true),
    V("uw-cities","u-wellness","One Day, Four Cities","AI story ad",true),
    V("uw-b12","u-wellness","B12 vs Coffee","Motion ad",true),
    V("uw-pov-nurse","u-wellness","POV: Nurse Visits","AI UGC ad",true),
    V("uw-169","u-wellness","What $169 Gets You","Offer ad",true),
    V("uw-office","u-wellness","Nurse at the Office","AI UGC ad",true),
    V("uw-nurse-comes","u-wellness","The Nurse Comes to You","Motion ad",true),
    V("uw-vlog","u-wellness","Blood Draw Vlog","AI vlog ad",true),
    V("uw-group-chat","u-wellness","Group Chat","Story ad",true),
    V("uw-glp1","u-wellness","GLP-1 in 25 Seconds","AI explainer ad",true),
    V("uw-myths","u-wellness","IV Myths","Myth-busting ad",true),
    V("uw-bag","u-wellness","What's in the Bag","AI product ad",true),
    V("uw-who-cares","u-wellness","Who Takes Care","Motion ad",true),
    V("uw-menu","u-wellness","The Menu","Product promo",true),
    V("uw-glp1q","u-wellness","GLP-1 Questions","FAQ ad",true),
    V("uw-start-labs","u-wellness","Start With Labs","Product promo",true),
    V("uw-before-test","u-wellness","Before Your Blood Test","Checklist ad",true),
  ]},
  {key:"social", label:"Social media reels", items:[
    V("insta-ad","Brand Storytelling","Instagram Ad","Kinetic type and motion design",true),
    V("konstanta","Konstanta","Instagram Ad","Photo and motion mix",true),
    V("sr-pietra-ig","Pietra","Instagram Ad","Product reel",true),
    V("sr-ig3","Messaging Campaign","Instagram Ad","Bold type, 3D and motion design",true),
    V("stocklift-vertical","StockLift","SaaS App Ad","Vertical cut for social",true),
    V("pietra-interview","Pietra","Interview Edit","For social media",true),
    V("zepter-palace","Zepter Palace","Real Estate Ad","Property tour with motion data",true),
    V("sr-pietra-event","Pietra","Event Edit","Launch event recap",true),
    V("cw-office1","Cushman & Wakefield","Real Estate Ad","Office building reel",true),
    V("pietra-roberto","Pietra","Interview Edit","For social media",true),
    V("zepter-prostor","Zepter House","Real Estate Ad","Presenter-led office space reel",true),
    V("checkit-totem","CheckIT Labs","Event Totem Video","Digital signage loop",true),
    V("pietra-stanko","Pietra","Interview Edit","For social media",true),
    V("cw-office2","Cushman & Wakefield","Real Estate Ad","Office space for rent",true),
    V("konstanta-totem","Konstanta","Digital Totem Video","Digital signage loop",true),
    V("zepter-re3","Zepter Zora","Real Estate Ad","Presenter-led property reel",true),
  ]},  {key:"corporate", label:"Corporate videos", items:[
    V("bcast","BCast","Podcast Intro","Split-screen edit and motion"),
    V("pietra-film","Pietra","Cinematic Launch Video","AI-powered video, refined by hand"),
    V("dominis-stone","Dominis Stone","AI Product Film","Stone surfaces brought to life"),
    V("cw-event","Cushman & Wakefield","Event Promo","Real estate conference promo"),
    V("futuri-nab","Futuri","NAB Show Promo","Trade show film for an AI media platform"),
    V("lp-sarah","Love and Peace","Talking Head Video","Documentary edit"),
  ]},
  {key:"cartoon", label:"Cartoon videos", items:[
    V("objectspectrum","Object Spectrum","Animated Explainer Video","2D animated product explainer"),
    V("berighteous","BeRighteous","Animated Explainer Video","2D animation, logistics"),
    V("loveandpeace","Rhythm & Truth","Animated Music Video","2D animation"),
    V("atlantic-wp","Atlantic.net","Animated Explainer Video","WordPress hosting"),
    V("gruponoa","Grupo Noa International","Animated Explainer Video","2D animation"),
    V("principal","Principal Computers","Animated Ad","2D character animation"),
  ]},
];
// Hidden for now. To show a client again, remove its name from this list.
const HIDDEN = ["u-wellness"];
TABS.forEach(t => t.items = t.items.filter(w => !HIDDEN.includes(w.client)));
for (let i = TABS.length - 1; i >= 0; i--) if (!TABS[i].items.length) TABS.splice(i, 1);
const ALL = Object.fromEntries(TABS.flatMap(t => t.items).map(w => [w.id, w]));
// Top reel rows. Row A: AI ads, never two UGC clips side by side (UGC, motion, UGC, motion, motion...).
// Row B: every social media reel.
const MARQUEE_A = ["uw-ugc-couch","uw-influencer","uw-menu","uw-cities","uw-b12","uw-pov-nurse","uw-normal","uw-office",
  "uw-start-labs","uw-vlog","uw-169","uw-bag","uw-myths","uw-glp1","uw-december"];
const MARQUEE_B = TABS.find(t => t.key === "social").items.map(w => w.id);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- AI marquee ----------
function fillMarquee(el, ids){
  const html = ids.map(id => { const w = ALL[id];
    return `<button class="reel-card" data-id="${id}" aria-label="Play ${w.client}, ${w.title}"><img src="media/${id}.webp?v=6" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="media/${id}-loop.mp4?v=5"></video><span class="play" aria-hidden="true"></span></button>`; }).join("");
  el.innerHTML = html + html.replace(/aria-label="[^"]*"/g, 'aria-hidden="true" tabindex="-1"');
}
const mA = document.getElementById("marqueeA"), mB = document.getElementById("marqueeB");
const shownA = MARQUEE_A.filter(id => ALL[id]);
if (shownA.length) fillMarquee(mA, shownA); else mA.remove();
fillMarquee(mB, MARQUEE_B);
document.querySelectorAll(".reel-card").forEach(c => c.addEventListener("click", () => openPlayer(ALL[c.dataset.id])));

// Reel rows: drift slowly on their own, page scroll nudges them a little,
// and you can grab and drag them (mouse or finger) or swipe sideways on a trackpad.
// Reviews run the same way: a second copy makes the loop seamless
const qT = document.getElementById("quoteTrack");
qT.innerHTML += qT.innerHTML.replace(/<blockquote>/g, '<blockquote aria-hidden="true">');
const rows = [{el:mA, dir:-1, x:0, v:0, drag:false}, {el:mB, dir:1, x:0, v:0, drag:false}, {el:qT, dir:-1, x:0, v:0, drag:false, slow:1.7}].filter(r => r.el.isConnected);
const BASE = 0.022;                       // px per ms when nothing touches them (about 22 px a second)
let scrollVel = 0, lastY = scrollY, lastT = performance.now();
rows.forEach(r => {
  const el = r.el; let sx = 0, lx = 0, lt = 0, moved = 0;
  el.addEventListener("pointerdown", e => { r.drag = true; r.cap = false; r.pid = e.pointerId; moved = 0; sx = lx = e.clientX; lt = performance.now(); r.v = 0; });
  el.addEventListener("pointermove", e => {
    if (!r.drag) return;
    const now = performance.now(), dx = e.clientX - lx;
    r.x += dx; moved += Math.abs(dx); r.v = dx / Math.max(now - lt, 1); lx = e.clientX; lt = now;
    // only take over the pointer once it is clearly a drag, so a simple click still opens the reel
    if (!r.cap && moved > 6) { r.cap = true; try { el.setPointerCapture(r.pid); } catch {} el.classList.add("grabbing"); }
  });
  const end = () => { r.drag = false; el.classList.remove("grabbing"); };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  // a drag is not a click
  el.addEventListener("click", e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
  // trackpad / shift+wheel sideways moves the row, vertical wheel still scrolls the page
  el.addEventListener("wheel", e => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault(); e.stopPropagation(); r.v = 0; r.x -= dx;
  }, {passive:false});
  el.addEventListener("mouseenter", () => r.hover = true);
  el.addEventListener("mouseleave", () => r.hover = false);
});
function ticker(t){
  const dt = Math.min(64, t - lastT); lastT = t;
  const dy = scrollY - lastY; lastY = scrollY;
  scrollVel += ((dy / Math.max(dt, 1)) - scrollVel) * 0.08;
  const nudge = Math.max(-0.12, Math.min(0.12, scrollVel * 0.05)); // gentle, never wild
  rows.forEach(r => {
    if (!r.drag) {
      const auto = reduceMotion ? 0 : (BASE * (r.slow || 1) * (r.hover ? 0.3 : 1) + Math.abs(nudge)) * (nudge < -0.02 ? -1 : 1);
      r.x += r.dir * auto * dt + r.v * dt;           // keep the throw momentum after a drag
      r.v *= Math.pow(0.94, dt / 16);                // momentum fades out
    }
    const half = r.el.scrollWidth / 2;
    while (r.x <= -half) r.x += half; while (r.x > 0) r.x -= half;
    r.el.style.transform = `translate3d(${r.x.toFixed(1)}px,0,0)`;
  });
  requestAnimationFrame(ticker);
}
rows.find(r => r.el === mB).x = -mB.scrollWidth / 4; requestAnimationFrame(ticker);

if (!reduceMotion) {
  // play only the reel cards that are actually on screen (keeps scrolling smooth)
  const mio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector("video");
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(()=>{}); } else v.pause();
  }), {rootMargin:"0px 100px"});
  document.querySelectorAll(".reel-card").forEach(c => mio.observe(c));
}

// ---------- Work grid ----------
const grid = document.getElementById("grid"), tabsEl = document.getElementById("tabs");
tabsEl.innerHTML = TABS.map((t,i) => `<button role="tab" aria-selected="${i===0}" data-key="${t.key}">${t.label}</button>`).join("");
function render(key){
  const t = TABS.find(x => x.key === key);
  grid.innerHTML = "";
  t.items.forEach((w, i) => {
    const b = document.createElement("button");
    b.className = "card" + (w.v ? " vertical" : "");
    b.style.animationDelay = (i * 0.05) + "s";
    b.setAttribute("aria-label", `Play ${w.client}, ${w.title}`);
    b.innerHTML = `<div class="media"><img src="media/${w.id}.webp?v=6" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="media/${w.id}-loop.mp4?v=5"></video></div>
      <div class="meta"><div class="ttl"><strong>${w.client}</strong><span class="typ">${w.title}</span></div><p class="note">${w.result || w.note}</p></div>`;
    const vid = b.querySelector("video");
    if (!reduceMotion) {
      b.addEventListener("mouseenter", () => { if (!vid.src) vid.src = vid.dataset.src; vid.play().then(()=>b.classList.add("playing")).catch(()=>{}); });
      b.addEventListener("mouseleave", () => { vid.pause(); b.classList.remove("playing"); });
    }
    b.addEventListener("click", () => openPlayer(w));
    grid.appendChild(b);
  });
}
tabsEl.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  tabsEl.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === t));
  render(t.dataset.key);
});
render(TABS[0].key);

// ---------- Service tiles: play background loops when visible ----------
const tio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target.querySelector("video");
  if (e.isIntersecting && !reduceMotion) { if (!v.src) v.src = v.dataset.src; v.play().catch(()=>{}); } else v.pause();
}), {threshold:.25});
document.querySelectorAll(".tile, .abm").forEach(t => tio.observe(t));

// ---------- Player ----------
const dlg = document.getElementById("player"), pv = document.getElementById("playerVideo");
const reelVideo = document.getElementById("reelVideo");
function openPlayer(w){
  reelVideo.pause();
  pv.src = `media/${w.id}.mp4`; pv.poster = `media/${w.id}.webp`;
  document.getElementById("playerCaption").textContent = `${w.client}, ${w.title}`;
  dlg.showModal(); pv.play().catch(()=>{});
}
function closePlayer(){ pv.pause(); pv.removeAttribute("src"); pv.load(); dlg.close(); if (!reduceMotion) reelVideo.play().catch(()=>{}); }
document.getElementById("closePlayer").addEventListener("click", closePlayer);
dlg.addEventListener("click", e => { if (e.target === dlg) closePlayer(); });
dlg.addEventListener("cancel", e => { e.preventDefault(); closePlayer(); });

// ---------- Reel: edit timeline + 3D tilt that straightens on scroll ----------
const timeline = document.getElementById("timeline"), playhead = document.getElementById("playhead");
const tcEl = document.getElementById("timecode"), soundBtn = document.getElementById("reelSound");
const trackV = document.getElementById("trackV"), reel = document.getElementById("reel");
// Clip blocks on the video track. Replace with the new reel's real cut points.
[6,3,4,2,5,3,2,4,6,3,2,3,5,2,4,3,6,2,3,4].forEach(n => { const s = document.createElement("span"); s.style.flex = n; trackV.appendChild(s); });
if (reduceMotion) { reelVideo.removeAttribute("autoplay"); reelVideo.pause(); }
const tc = t => { const f = Math.floor((t % 1) * 25), s = Math.floor(t) % 60, m = Math.floor(t / 60) % 60, h = Math.floor(t / 3600);
  return [h,m,s,f].map(n => String(n).padStart(2,"0")).join(":"); };
function frame(){
  const d = reelVideo.duration || 1, p = reelVideo.currentTime / d;
  playhead.style.left = (16 + p * (timeline.clientWidth - 32)) + "px";
  tcEl.textContent = tc(reelVideo.currentTime);
  timeline.setAttribute("aria-valuenow", Math.round(p * 100));
  if (!reduceMotion) {
    const r = reel.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.9)));
    reel.style.setProperty("--tilt", (22 * (1 - k)).toFixed(2) + "deg");
    reel.style.setProperty("--scale", (0.92 + 0.08 * k).toFixed(3));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const seek = e => { const r = timeline.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (e.clientX - r.left - 16) / (r.width - 32))); reelVideo.currentTime = p * (reelVideo.duration || 0); };
let drag = false;
// On a phone a touch only seeks on tap; the finger stays free to scroll the page past the reel
// Finger or mouse: press and slide along the timeline to scrub. The timeline only claims sideways
// moves (touch-action: pan-y), so an up/down swipe over it still scrolls the page.
timeline.addEventListener("pointerdown", e => { drag = true; try { timeline.setPointerCapture(e.pointerId); } catch {} seek(e); });
timeline.addEventListener("pointercancel", () => drag = false);
timeline.addEventListener("pointermove", e => { if (drag) seek(e); });
timeline.addEventListener("pointerup", () => drag = false);
timeline.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") reelVideo.currentTime += 2;
  if (e.key === "ArrowLeft") reelVideo.currentTime -= 2;
  if (e.key === " ") { e.preventDefault(); reelVideo.paused ? reelVideo.play() : reelVideo.pause(); }
});
soundBtn.addEventListener("click", () => {
  const on = reelVideo.muted;
  reelVideo.muted = !on;
  if (on) { reelVideo.currentTime = 0; reelVideo.play(); }
  soundBtn.textContent = on ? "Mute" : "Play with sound";
  soundBtn.setAttribute("aria-pressed", on);
});

// ---------- Hero headline: words blur in ----------
(() => {
  const h1 = document.querySelector(".hero h1");
  h1.setAttribute("aria-label", h1.textContent.trim());
  let i = 0;
  const wrap = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement("span"); s.className = "w"; s.textContent = part;
        s.setAttribute("aria-hidden", "true");
        s.style.animationDelay = (0.12 + i++ * 0.07) + "s"; frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) wrap(n);
  });
  wrap(h1);
  // gradient must sit on each word span, not on the animated parent
  h1.querySelectorAll(".grad .w").forEach(w => w.classList.add("grad"));
})();

// ---------- Logos ----------
const lt = document.getElementById("logoTrack");
const logos = Array.from({length:30}, (_, i) => `<img src="${i+1}.png" alt="" loading="eager" decoding="async">`).join("");
lt.innerHTML = logos + logos;

// ---------- Count-up stats ----------
const sio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; sio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = to.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1400;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - p, 3);
    el.textContent = (dec ? (to * e2).toFixed(dec) : Math.round(to * e2).toLocaleString("en-US")) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.5});
document.querySelectorAll("[data-count]").forEach(el => sio.observe(el));

// ---------- Framer-style scroll animation ----------
// Section headings: words rise out of a blur, one after another
document.querySelectorAll("section h2").forEach(h => {
  h.setAttribute("aria-label", h.textContent.trim());
  let i = 0;
  const wrap = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement("span"); s.className = "sw"; s.textContent = part; s.setAttribute("aria-hidden","true");
        s.style.transitionDelay = (i++ * 0.055) + "s"; frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) wrap(n);
  });
  wrap(h); h.classList.add("split");
});
// Everything else: fade, lift and un-blur, staggered within each group
const groups = [".clients", ".stats > div", ".eyebrow", ".section-intro .sub", ".tabs", ".tile", ".process li", ".faq-list details", ".contact form", ".contact .sub", "footer"];
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), {threshold:.12, rootMargin:"0px 0px -6% 0px"});
groups.forEach(sel => document.querySelectorAll(sel).forEach((el, k) => {
  el.classList.add("reveal"); el.style.transitionDelay = (k % 4) * 0.09 + "s"; rio.observe(el);
}));
document.querySelectorAll("section h2.split, .process ol").forEach(el => rio.observe(el));
// Work cards reveal as they enter (re-run after each tab switch)
function observeCards(){ grid.querySelectorAll(".card").forEach((c, k) => { c.classList.add("reveal"); c.style.transitionDelay = (k % 2) * 0.08 + "s"; rio.observe(c); }); }
observeCards();
tabsEl.addEventListener("click", () => requestAnimationFrame(observeCards));

// Process: steps light up one after another as the section scrolls through the screen
const stepsEl = document.getElementById("steps"), stepsBar = document.getElementById("stepsBar");
const stepItems = [...stepsEl.children];
function steps(){
  const r = stepsEl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.6)));
  stepsBar.style.width = (p * 100).toFixed(1) + "%";
  const n = reduceMotion ? 4 : Math.ceil(p * 4 - 0.001);
  stepItems.forEach((li, i) => li.classList.toggle("on", i < n));
  requestAnimationFrame(steps);
}
requestAnimationFrame(steps);

// Parallax: service tile videos drift slower than the page
const tiles = [...document.querySelectorAll(".tile video")];
function parallax(){
  tiles.forEach(v => { const r = v.parentElement.getBoundingClientRect(); const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; v.style.translate = `0 ${(c * -40).toFixed(1)}px`; });
  requestAnimationFrame(parallax);
}
if (!reduceMotion) requestAnimationFrame(parallax);

// Cursor: soft page glow + border light that follows the pointer on every surface
const glow = document.getElementById("cursorGlow");
let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
addEventListener("pointermove", e => {
  tx = e.clientX; ty = e.clientY;
  const el = e.target.closest(".card, .tile, .reel-card, .quote-grid blockquote, .stats, .faq-list details, .process li");
  if (el) { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px"); }
});
(function follow(){ gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12; glow.style.transform = `translate3d(${gx}px,${gy}px,0)`; requestAnimationFrame(follow); })();

// Smooth inertial scroll (Lenis), the Framer feel
if (!reduceMotion && window.Lenis) {
  const lenis = window.lenis = new Lenis({lerp:0.12, wheelMultiplier:1, smoothWheel:true});
  (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"); if (id.length < 2) { e.preventDefault(); lenis.scrollTo(0); return; }
    const t = document.querySelector(id); if (t) { e.preventDefault(); lenis.scrollTo(t, {offset:-90}); }
  }));
  dlg.addEventListener("close", () => lenis.start());
  const open = dlg.showModal.bind(dlg); dlg.showModal = () => { lenis.stop(); open(); };
}

// ---------- Contact form (Formspree endpoint from the old site) ----------
const form = document.getElementById("contactForm"), status = document.getElementById("formStatus");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email || !data.message) { status.textContent = "Fill in your name, email and what you need."; return; }
  status.textContent = "Sending…";
  try {
    const r = await fetch("https://formspree.io/f/xykkyqpn", {method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"}, body:JSON.stringify(data)});
    if (!r.ok) throw new Error();
    form.reset(); status.textContent = "Message sent. I'll get back to you soon.";
  } catch { status.textContent = "The message didn't send. Write to filip.paunovski@gmail.com instead."; }
});

// Phone menu
(() => {
  const top = document.querySelector(".top"), btn = document.getElementById("menuBtn");
  btn.addEventListener("click", () => { const o = top.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  top.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => { top.classList.remove("open"); btn.setAttribute("aria-expanded", false); }));
})();
