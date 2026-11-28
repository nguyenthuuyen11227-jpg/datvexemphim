"use strict";

// ===== DỮ LIỆU =====
const MOVIES = [
  { id: 1, title: "Đêm Cuối Ở Hội An", genre: "Tình cảm", dur: 112, age: "T13", star: 8.6, em: "🏮", c: ["#ff7a3d", "#8a1c4a"], desc: "Hai người xa lạ gặp nhau trong đêm hội đèn lồng và thay đổi cả mùa hè.", now: true },
  { id: 2, title: "Mã Nguồn Số 9", genre: "Viễn tưởng", dur: 128, age: "T16", star: 8.9, em: "🤖", c: ["#35e0e8", "#2b1a8f"], desc: "Một lập trình viên phát hiện AI đang viết lại chính ký ức của cô.", now: true },
  { id: 3, title: "Con Đường Mây", genre: "Phiêu lưu", dur: 105, age: "P", star: 8.2, em: "☁️", c: ["#6ee7a8", "#0f6a8f"], desc: "Cậu bé 10 tuổi leo lên đỉnh Fansipan để tìm lại chiếc diều của ông.", now: true },
  { id: 4, title: "Tiếng Gọi Từ Giếng Cổ", genre: "Kinh dị", dur: 98, age: "T18", star: 7.8, em: "👻", c: ["#9b5de5", "#1a0933"], desc: "Ngôi làng im lặng suốt trăm năm bỗng nghe thấy tiếng gọi tên từng người.", now: true },
  { id: 5, title: "Quán Cà Phê Số 7", genre: "Hài", dur: 101, age: "T13", star: 8.0, em: "☕", c: ["#ffb627", "#9c3d12"], desc: "Chủ quán vụng về và cô nhân viên mới biến mỗi ngày bán hàng thành thảm họa vui nhộn.", now: true },
  { id: 6, title: "Thành Phố Không Ngủ", genre: "Hành động", dur: 119, age: "T16", star: 8.4, em: "🏍️", c: ["#ff3d7f", "#4a0b5e"], desc: "Một đêm, một chiếc xe máy và 40 km truy đuổi xuyên Sài Gòn.", now: true },
  { id: 7, title: "Hạ Đỏ", genre: "Tình cảm", dur: 110, age: "T13", soon: "20/12", em: "🌺", c: ["#ff5d8f", "#7a1fa2"], now: false },
  { id: 8, title: "Biệt Đội Mèo Hoang", genre: "Hoạt hình", dur: 95, age: "P", soon: "25/12", em: "🐱", c: ["#f9c74f", "#f3722c"], now: false },
  { id: 9, title: "Sóng Thần 2099", genre: "Hành động", dur: 132, age: "T16", soon: "01/01", em: "🌊", c: ["#4cc9f0", "#3a0ca3"], now: false },
];
const COMBOS = [
  { id: "c1", name: "Bắp ngọt + Nước", note: "1 bắp vừa, 1 nước 22oz", price: 69000, em: "🍿" },
  { id: "c2", name: "Combo đôi", note: "2 bắp, 2 nước", price: 129000, em: "🥤" },
  { id: "c3", name: "Nước ngọt", note: "Ly lớn 32oz", price: 35000, em: "🧃" },
];
const TIMES = ["09:30", "12:00", "14:45", "17:15", "19:45", "22:00"];
const ROWS = "ABCDEFGH".split(""), COLS = 10, VIP = ["G", "H"], PRICE = { n: 90000, v: 120000 }, MAX = 8;

const S = { movie: null, date: null, time: null, seats: new Set(), combos: {}, step: 1 };
const $ = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString("vi-VN") + " ₫";
const isVip = (id) => VIP.includes(id[0]);
const setTheme = (el, m) => { el.style.setProperty("--c1", m.c[0]); el.style.setProperty("--c2", m.c[1]); };

// ===== HERO TỰ CHUYỂN =====
const heroList = MOVIES.filter((m) => m.now).slice(0, 4);
let heroIdx = 0, heroTimer;
function renderHero(i) {
  heroIdx = i;
  const m = heroList[i];
  setTheme($("top"), m);
  $("heroInner").innerHTML = `
    <div class="hero-text">
      <span class="tag">Đang hot · ${m.genre}</span>
      <h1>${m.title}</h1>
      <p>${m.desc}</p>
      <div class="hero-meta"><span>★ ${m.star}</span><span>${m.dur} phút</span><span>${m.age}</span></div>
      <button class="btn" data-book="${m.id}">🎟️ Đặt vé ngay</button>
      <a class="btn ghost" href="#phim" style="text-decoration:none;display:inline-block">Xem phim khác</a>
    </div>
    <div class="hero-art" aria-hidden="true">${m.em}</div>`;
  $("heroDots").innerHTML = heroList.map((_, k) => `<button class="${k === i ? "on" : ""}" data-hero="${k}" aria-label="Phim ${k + 1}"></button>`).join("");
}
function autoHero() { clearInterval(heroTimer); heroTimer = setInterval(() => renderHero((heroIdx + 1) % heroList.length), 5500); }

// ===== DANH SÁCH PHIM =====
let genre = "Tất cả";
function card(m) {
  return `<button class="card ${m.now ? "" : "soon"}" ${m.now ? `data-book="${m.id}"` : "tabindex='-1'"} style="--c1:${m.c[0]};--c2:${m.c[1]}">
    <div class="poster">
      <span class="badge age">${m.age}</span>${m.now ? `<span class="badge star">★ ${m.star}</span>` : ""}
      <span class="em">${m.em}</span><span class="ptitle">${m.title}</span>
      ${m.now ? `<span class="buy">🎟️ Đặt vé</span>` : ""}
    </div>
    <div class="meta">${m.title}</div>
    <div class="sub">${m.genre} · ${m.dur} phút${m.now ? "" : " · Khởi chiếu " + m.soon}</div>
  </button>`;
}
function renderGrids() {
  const genres = ["Tất cả", ...new Set(MOVIES.filter((m) => m.now).map((m) => m.genre))];
  $("filters").innerHTML = genres.map((g) => `<button class="chip" data-genre="${g}" aria-pressed="${g === genre}">${g}</button>`).join("");
  $("gridNow").innerHTML = MOVIES.filter((m) => m.now && (genre === "Tất cả" || m.genre === genre)).map(card).join("");
  $("gridSoon").innerHTML = MOVIES.filter((m) => !m.now).map(card).join("");
}

// ===== ĐẶT VÉ =====
function dates() {
  const n = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i);
    return { key: d.toISOString().slice(0, 10), label: `${i ? n[d.getDay()] : "Hôm nay"}, ${d.getDate()}/${d.getMonth() + 1}` };
  });
}
function taken() {
  let h = 0;
  for (const ch of `${S.movie.id}${S.date.key}${S.time}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const t = new Set();
  ROWS.forEach((r) => { for (let c = 1; c <= COLS; c++) { h = (h * 1664525 + 1013904223) >>> 0; if (h % 100 < 24) t.add(r + c); } });
  return t;
}
function openBooking(id) {
  const m = MOVIES.find((x) => x.id === id);
  Object.assign(S, { movie: m, date: dates()[0], time: null, seats: new Set(), combos: {}, step: 1 });
  setTheme($("booking"), m);
  $("bkPoster").textContent = m.em;
  $("bkTitle").textContent = m.title;
  $("bkMeta").textContent = `${m.genre} · ${m.dur} phút · ${m.age} · ★ ${m.star}`;
  $("bkDesc").textContent = m.desc;
  $("dateChips").innerHTML = dates().map((d) => `<button class="chip" data-date="${d.key}" aria-pressed="${d.key === S.date.key}">${d.label}</button>`).join("");
  renderTimes();
  $("comboList").innerHTML = COMBOS.map((c) => `
    <div class="combo"><span class="ce">${c.em}</span><div><b>${c.name}</b><small>${c.note} · ${money(c.price)}</small></div>
    <div class="qty"><button data-q="${c.id}" data-d="-1" aria-label="Giảm">−</button><span id="q-${c.id}">0</span><button data-q="${c.id}" data-d="1" aria-label="Tăng">+</button></div></div>`).join("");
  $("booking").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  goStep(1);
}
function renderTimes() {
  $("timeChips").innerHTML = TIMES.map((t) => `<button class="chip" data-time="${t}" aria-pressed="${t === S.time}">${t}</button>`).join("");
}
function renderSeats() {
  const tk = taken();
  $("seatMap").innerHTML = ROWS.map((r) => {
    let h = `<div class="row"><b>${r}</b>`;
    for (let c = 1; c <= COLS; c++) {
      const id = r + c, t = tk.has(id);
      h += `<button class="seat ${isVip(id) ? "vip" : ""} ${t ? "taken" : ""} ${S.seats.has(id) ? "selected" : ""}" data-seat="${id}" ${t ? "disabled" : ""} aria-label="Ghế ${id}${isVip(id) ? " VIP" : ""}">${id}</button>`;
      if (c === COLS / 2) h += `<span class="gap"></span>`;
    }
    return h + "</div>";
  }).join("");
}
function totals() {
  const seats = [...S.seats].reduce((s, id) => s + (isVip(id) ? PRICE.v : PRICE.n), 0);
  const food = COMBOS.reduce((s, c) => s + c.price * (S.combos[c.id] || 0), 0);
  return { seats, food, all: seats + food };
}
function goStep(n) {
  S.step = n;
  document.querySelectorAll(".pane").forEach((p) => p.classList.toggle("on", Number(p.dataset.pane) === n));
  document.querySelectorAll("#steps li").forEach((li, i) => { li.classList.toggle("on", i + 1 === n); li.classList.toggle("past", i + 1 < n); });
  if (n === 2) renderSeats();
  refresh();
}
function refresh() {
  const t = totals(), seats = [...S.seats].sort();
  $("sumTotal").textContent = money(t.all);
  $("sumInfo").textContent = !S.time ? "Chọn giờ chiếu để tiếp tục" : seats.length ? `${S.time} · ${S.date.label} · Ghế ${seats.join(", ")}` : `${S.time} · ${S.date.label} · Chưa chọn ghế`;
  $("btnBack").style.visibility = S.step === 1 ? "hidden" : "visible";
  $("btnNext").textContent = ["Chọn ghế →", "Chọn bắp nước →", "Thanh toán 💳"][S.step - 1];
  $("btnNext").disabled = (S.step === 1 && !S.time) || (S.step === 2 && !seats.length);
}
function next() {
  if (S.step < 3) return goStep(S.step + 1);
  const seats = [...S.seats].sort(), t = totals();
  const food = COMBOS.filter((c) => S.combos[c.id]).map((c) => `${S.combos[c.id]}× ${c.name}`).join(", ") || "Không";
  const code = "NC" + Math.random().toString(36).slice(2, 8).toUpperCase();
  $("ticketBody").innerHTML = `
    <div class="ln"><span>Phim</span><b>${S.movie.title}</b></div>
    <div class="ln"><span>Suất</span><b>${S.time} · ${S.date.label}</b></div>
    <div class="ln"><span>Ghế</span><b>${seats.join(", ")}</b></div>
    <div class="ln"><span>Bắp nước</span><b>${food}</b></div>
    <div class="ln"><span>Tổng</span><b>${money(t.all)}</b></div>
    <div class="ln" style="border:0"><span>Mã vé</span><b style="font-size:1.3rem;letter-spacing:.1em">${code}</b></div>`;
  $("barcode").style.background = "repeating-linear-gradient(90deg," + Array.from({ length: 36 }, (_, i) => `#2a1200 ${i * 2.7}%,#2a1200 ${i * 2.7 + 0.6 + Math.random() * 1.4}%,transparent 0,transparent ${(i + 1) * 2.7}%`).join(",") + ")";
  closeBooking();
  $("done").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  confetti();
}
function closeBooking() { $("booking").classList.add("hidden"); document.body.style.overflow = ""; }
function closeDone() { $("done").classList.add("hidden"); document.body.style.overflow = ""; $("phim").scrollIntoView(); }

// ===== PHÁO GIẤY =====
function confetti() {
  const cv = $("confetti"), ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#ff3d7f", "#ffb627", "#35e0e8", "#9b5de5", "#6ee7a8"];
  const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, w: 6 + Math.random() * 6, h: 10 + Math.random() * 8, vy: 2 + Math.random() * 4, vx: -2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4, c: cols[(Math.random() * 5) | 0] }));
  let f = 0;
  (function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); });
    if (++f < 260) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

// ===== SỰ KIỆN =====
document.addEventListener("click", (e) => {
  const t = e.target;
  const book = t.closest("[data-book]"); if (book) return openBooking(Number(book.dataset.book));
  const hero = t.closest("[data-hero]"); if (hero) { renderHero(Number(hero.dataset.hero)); return autoHero(); }
  const g = t.closest("[data-genre]"); if (g) { genre = g.dataset.genre; return renderGrids(); }
  const d = t.closest("[data-date]"); if (d) {
    S.date = dates().find((x) => x.key === d.dataset.date); S.time = null; S.seats.clear();
    document.querySelectorAll("[data-date]").forEach((b) => b.setAttribute("aria-pressed", b === d)); renderTimes(); return refresh();
  }
  const tm = t.closest("[data-time]"); if (tm) { S.time = tm.dataset.time; S.seats.clear(); renderTimes(); return refresh(); }
  const s = t.closest("[data-seat]"); if (s && !s.disabled) {
    const id = s.dataset.seat;
    if (S.seats.has(id)) S.seats.delete(id);
    else if (S.seats.size >= MAX) return alert(`Tối đa ${MAX} ghế mỗi lần đặt.`);
    else S.seats.add(id);
    s.classList.toggle("selected"); return refresh();
  }
  const q = t.closest("[data-q]"); if (q) {
    const id = q.dataset.q; S.combos[id] = Math.max(0, Math.min(10, (S.combos[id] || 0) + Number(q.dataset.d)));
    $("q-" + id).textContent = S.combos[id]; return refresh();
  }
});
$("btnNext").addEventListener("click", next);
$("btnBack").addEventListener("click", () => goStep(S.step - 1));
$("bkClose").addEventListener("click", closeBooking);
$("btnDone").addEventListener("click", closeDone);
$("booking").addEventListener("click", (e) => { if (e.target === $("booking")) closeBooking(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeBooking(); if (!$("done").classList.contains("hidden")) closeDone(); } });

// Hiệu ứng hiện dần khi cuộn
const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

renderHero(0); autoHero(); renderGrids();