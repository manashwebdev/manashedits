(() => {
const C = window.CONFIG, $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const wa = (a, m) => { a.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`; a.target = "_blank"; a.rel = "noopener"; };
all("[data-t]").forEach(e => e.textContent = e.dataset.t.split(".").reduce((o, k) => o[k], C));
const icons = { film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 12h18M3 7.5h4M3 16.5h4M17 7.5h4M17 16.5h4"/>', route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>', sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>' };
$("#get").innerHTML = C.get.map(([i, t]) => `<li class="fade"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i]}</svg>${t}</li>`).join("");
$("#reviews").innerHTML = C.reviews.items.map(([src, t]) => `<figure class="fade"><img src="${src}" alt="Client message: ${t}"></figure>`).join("");
C.reviews.people.forEach(([quote, name, role, photo]) => {
  const card = document.createElement("figure"); card.className = "person fade";
  const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text || ""; card.append(e); return e; };
  if (photo) { const i = add("img"); i.src = photo; i.alt = name; } else add("b", name[0]).setAttribute("aria-hidden", "true");
  add("figcaption", name); add("small", role); add("blockquote", "“" + quote + "”");
  $("#reviews").append(card);
});
$("#reviews").insertAdjacentHTML("beforeend", `<div class="next fade"><h3>${C.reviews.nextTitle}</h3><p>${C.reviews.nextText}</p><a class="btn gold wa">${C.reviews.nextButton}</a></div>`);
const tmSet = () => { const s = document.createElement("div"); s.className = "tm-set";
  s.innerHTML = C.testimonials.items.map(([q, name, role, photo]) => `<article class="tmc"><img src="${photo}" alt="${name}" width="88" height="88" loading="lazy"><h3>${name}</h3><small>${role}</small><span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“${q}”</blockquote></article>`).join(""); return s; };
const tmA = tmSet(), tmB = tmSet(); tmB.setAttribute("aria-hidden", "true"); tmB.querySelectorAll("img").forEach(i => i.alt = "");
$("#tmTrack").append(tmA, tmB);
$("#steps").innerHTML = C.steps.map(t => `<li class="fade">${t}</li>`).join("");
$("#includes").textContent = "Each includes: " + C.includes.join(", ").toLowerCase() + ".";
$("#plans").innerHTML = C.plans.map(p => `<div class="plan fade ${p.popular ? "pop" : ""}"><div>${p.popular ? `<span class="badge">${C.popularLabel}</span>` : ""}<h3>${p.name}</h3><p>${p.per}</p></div><strong>${p.price}</strong><a class="btn ${p.popular ? "gold" : ""}" data-plan="${p.name}">${C.choose} ${p.name}</a></div>`).join("");
all(".wa").forEach(a => wa(a, C.message));
all("[data-plan]").forEach(a => wa(a, C.planMessage.replace("{plan}", a.dataset.plan)));
wa($("#bulk"), C.bulk.message);
$("#also").href = C.also.link; $("#phone").textContent = "WhatsApp " + C.phoneLabel;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = $("#heroVideo"); hero.poster = C.hero.poster; hero.muted = true;
if (!navigator.connection?.saveData) { hero.src = C.hero.video; hero.play().catch(() => {}); all(".loop").forEach(v => { v.muted = true; v.src = v.dataset.src; v.play().catch(() => {}); }); }
const reels = [hero, ...all(".loop")];
reels.forEach(v => { v.loop = true; v.muted = true; v.addEventListener("ended", () => { v.currentTime = 0; v.play().catch(() => {}); }); v.addEventListener("pause", () => { if (!document.hidden && !box.open && !v.ended) v.play().catch(() => {}); }); });
const keepAlive = () => { if (hero.src && !box.open) reels.forEach(v => { if (v.paused) v.play().catch(() => {}); }); };
document.addEventListener("visibilitychange", keepAlive); addEventListener("focus", keepAlive); addEventListener("pageshow", keepAlive); addEventListener("touchstart", keepAlive, { passive: true, once: true }); setInterval(keepAlive, 1500);
const box = $("#box"), player = $("#player"); let n = 0;
const show = i => { n = (i + C.videos.length) % C.videos.length; const [src, poster, label] = C.videos[n];
  player.poster = poster; player.src = src; $("#label").textContent = label; player.play().catch(() => {}); };
C.videos.forEach(([src, poster, label], i) => {
  const b = document.createElement("button"); b.className = "card fade"; b.setAttribute("aria-label", "Play " + label);
  b.innerHTML = `<span class="frame"><img src="${poster}" alt="${label}" loading="lazy" width="480" height="854"><video muted loop playsinline preload="none"></video><i aria-hidden="true">▶</i></span><span>${label}</span>`;
  const v = b.querySelector("video");
  if (!still && matchMedia("(hover: hover) and (min-width: 760px)").matches) {
    b.onmouseenter = () => { if (!v.src) v.src = src; v.muted = true; v.classList.add("on"); v.play().catch(() => {}); };
    b.onmouseleave = () => { v.classList.remove("on"); v.pause(); };
  }
  b.onclick = () => { v.pause(); box.showModal(); show(i); };
  $("#grid").append(b);
});
$("#prev").onclick = () => show(n - 1); $("#next").onclick = () => show(n + 1); $("#close").onclick = () => box.close();
box.onclose = () => { player.pause(); player.removeAttribute("src"); player.load(); if (hero.src) [hero, ...all(".loop")].forEach(v => v.play().catch(() => {})); };
box.onkeydown = e => { if (e.target === player) return; if (e.key === "ArrowLeft") show(n - 1); if (e.key === "ArrowRight") show(n + 1); };
let x = null, y = 0;
box.ontouchstart = e => { x = e.touches[0].clientX; y = e.touches[0].clientY; };
box.ontouchend = e => { if (x === null) return; const t = e.changedTouches[0], dx = t.clientX - x; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(t.clientY - y)) show(n + (dx < 0 ? 1 : -1)); x = null; };
all("h2").forEach(h => h.classList.add("fade"));
const bar = $("#progress"), move = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
addEventListener("scroll", move, { passive: true }); move();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))));
all(".fade").forEach(e => io.observe(e));
})();
