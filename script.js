/* ============ CÓDIGO ============ */
const $ = s => document.querySelector(s);
const wa = (nome) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(nome ? CONFIG.mensagem(nome) : "Olá! Vim pelo site da Eliseu Motos.")}`;
const fmt = n => n.toLocaleString("pt-BR");
// Imagem provisória quando a moto ainda não tem foto
const ph = t => "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='#2a2622'/><g fill='none' stroke='#E8590C' stroke-width='9' stroke-linecap='round'><circle cx='250' cy='360' r='70'/><circle cx='560' cy='360' r='70'/><path d='M250 360l90-120h130l90 120M340 240l-20-40h-50M470 240l-30 120'/></g><text x='400' y='520' fill='#bbb' font-family='sans-serif' font-size='28' text-anchor='middle'>${t}</text></svg>`);
const imgs = m => m.fotos.length ? m.fotos : [ph("Foto da moto aqui")];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

document.querySelectorAll("[data-wa]").forEach(a => a.href = wa());
$("#addr").textContent = CONFIG.endereco; $("#faddr").textContent = CONFIG.endereco;
$("#hours").textContent = CONFIG.horarios; $("#route").href = CONFIG.mapaRota;
$("#insta").href = CONFIG.instagram; $("#yr").textContent = new Date().getFullYear();
if (CONFIG.mapaEmbed) { $("#map").style.border = "0"; $("#map").innerHTML = `<iframe src="${esc(CONFIG.mapaEmbed)}" loading="lazy" title="Mapa da loja"></iframe>`; }

// menu mobile
const menu = $("#menu"), burger = $("#burger");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.textContent = o ? "×" : "☰"; };
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.textContent = "☰"; } });

// carrossel
const feat = MOTOS.filter(m => m.destaque);
$("#track").innerHTML = feat.map(m => `<button class="slide" data-id="${m.id}" aria-label="Ver detalhes: ${esc(m.nome)}"><img src="${imgs(m)[0]}" alt="${esc(m.nome)}"><div class="cap"><small>${esc(m.categoria)}</small><h3>${esc(m.nome)}</h3><span>${esc(m.marca)} · ${m.ano} · ${fmt(m.km)} km</span></div></button>`).join("");
$("#dots").innerHTML = feat.map((_, i) => `<button aria-label="Ir para a moto ${i + 1}"></button>`).join("");
let cur = 0, timer;
function go(i) { cur = (i + feat.length) % feat.length; $("#track").style.transform = `translateX(-${cur * 100}%)`; document.querySelectorAll("#dots button").forEach((b, k) => b.setAttribute("aria-current", k === cur)); }
function play() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => go(cur + 1), 5500); }
$(".prev").onclick = () => { go(cur - 1); play(); }; $(".next").onclick = () => { go(cur + 1); play(); };
document.querySelectorAll("#dots button").forEach((b, i) => b.onclick = () => { go(i); play(); });
const car = $("#car"); let sx = null;
car.addEventListener("touchstart", e => { sx = e.touches[0].clientX; clearInterval(timer); }, {passive:true});
car.addEventListener("touchend", e => { if (sx !== null) { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); sx = null; } play(); });
car.addEventListener("mouseenter", () => clearInterval(timer)); car.addEventListener("mouseleave", play);
go(0); play();

// filtros
const uniq = k => [...new Set(MOTOS.map(m => m[k]))].sort();
function fill(id, label, vals) { $(id).innerHTML = `<option value="">${label}</option>` + vals.map(v => `<option>${esc(v)}</option>`).join(""); }
fill("#fMarca", "Todas as marcas", uniq("marca")); fill("#fModelo", "Todos os modelos", uniq("modelo"));
fill("#fAno", "Todos os anos", uniq("ano").reverse()); fill("#fCat", "Todas as categorias", uniq("categoria"));
$("#fMarca").addEventListener("change", () => { // modelos acompanham a marca escolhida
  const b = $("#fMarca").value; fill("#fModelo", "Todos os modelos", [...new Set(MOTOS.filter(m => !b || m.marca === b).map(m => m.modelo))].sort());
});
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function render() {
  const q = norm($("#q").value.trim()), b = $("#fMarca").value, mo = $("#fModelo").value, a = $("#fAno").value, c = $("#fCat").value, k = $("#fKm").value;
  const [k1, k2] = k ? k.split("-").map(Number) : [0, Infinity];
  const list = MOTOS.filter(m => (!b || m.marca === b) && (!mo || m.modelo === mo) && (!a || m.ano == a) && (!c || m.categoria === c) && m.km >= k1 && m.km <= k2 && (!q || norm([m.nome, m.marca, m.modelo, m.cor, m.categoria, m.ano].join(" ")).includes(q)));
  document.querySelectorAll("#pills button").forEach(p => p.setAttribute("aria-pressed", p.dataset.cat === $("#fCat").value));
  $("#count").textContent = `${list.length} ${list.length === 1 ? "moto encontrada" : "motos encontradas"}`;
  $("#grid").innerHTML = list.length ? list.map(m => `<article class="card"><button class="ph" data-id="${m.id}" aria-label="Ver detalhes: ${esc(m.nome)}"><img loading="lazy" src="${imgs(m)[0]}" alt="${esc(m.nome)}">${m.demo ? '<span class="tag">Exemplo</span>' : ""}</button><div class="body"><div><h3>${esc(m.nome)}</h3><p class="sub">${esc(m.marca)} · ${esc(m.modelo)}</p></div><p class="sub">${m.ano} · ${fmt(m.km)} km · ${m.cc} cc · ${esc(m.cor)}</p><div class="acts"><a class="btn" href="${wa(m.nome)}" target="_blank" rel="noopener">Consultar valor pelo WhatsApp</a><button class="link" data-id="${m.id}">Ver detalhes →</button></div></div></article>`).join("") : `<div class="empty">Nenhuma moto com esses filtros. Limpe os filtros ou pergunte pelo WhatsApp se ela chega em breve.</div>`;
}
document.querySelectorAll(".filters input,.filters select").forEach(el => el.addEventListener("input", render));
$("#clear").onclick = () => { document.querySelectorAll(".filters input,.filters select").forEach(el => el.value = ""); fill("#fModelo", "Todos os modelos", uniq("modelo")); render(); };
// categorias: menu do topo e botões acima dos filtros
const cats = uniq("categoria");
$("#catnav").innerHTML = cats.map(c => `<li><a href="#motos" data-cat="${esc(c)}">${esc(c)}</a></li>`).join("") + `<li><a href="#motos" data-cat="">Todas as motos</a></li>`;
$("#pills").innerHTML = [""].concat(cats).map(c => `<button data-cat="${esc(c)}">${c ? esc(c) : "Todas"}</button>`).join("");
document.addEventListener("click", e => { const t = e.target.closest("[data-cat]"); if (t) { $("#fCat").value = t.dataset.cat; render(); } });
render();

// detalhes + galeria + ampliação
const dlg = $("#dlg"), zoom = $("#zoom");
function open(id) {
  const m = MOTOS.find(x => x.id == id), im = imgs(m);
  $("#md").innerHTML = `<div><img class="big" id="big" src="${im[0]}" alt="${esc(m.nome)}" title="Clique para ampliar"><div class="thumbs">${im.map((s, i) => `<button data-i="${i}" aria-label="Foto ${i + 1}" ${i ? "" : 'aria-current="true"'}><img src="${s}" alt=""></button>`).join("")}</div></div><div><p class="sub" style="margin:0;color:var(--mut)">${esc(m.marca)} · ${esc(m.modelo)}</p><h2>${esc(m.nome)}</h2><dl class="spec" style="font-size:16px"><div>Ano <b>${m.ano}</b></div><div>Km <b>${fmt(m.km)}</b></div><div>Cilindrada <b>${m.cc} cc</b></div><div>Cor <b>${esc(m.cor)}</b></div></dl><p>${esc(m.descricao)}</p>${m.extras.length ? `<ul>${m.extras.map(e => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}<a class="btn" href="${wa(m.nome)}" target="_blank" rel="noopener">Consultar valor pelo WhatsApp</a></div>`;
  $("#md").querySelectorAll(".thumbs button").forEach(b => b.onclick = () => { $("#big").src = im[b.dataset.i]; $("#md").querySelectorAll(".thumbs button").forEach(x => x.removeAttribute("aria-current")); b.setAttribute("aria-current", "true"); });
  $("#big").onclick = () => { zoom.querySelector("img").src = $("#big").src; zoom.classList.add("on"); };
  dlg.showModal();
}
document.addEventListener("click", e => { const t = e.target.closest("[data-id]"); if (t) open(t.dataset.id); });
$("#mx").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
zoom.onclick = () => zoom.classList.remove("on");
document.addEventListener("keydown", e => { if (e.key === "Escape") zoom.classList.remove("on"); });

// serviços e FAQ
$("#serv").innerHTML = SERVICOS.map(s => `<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
$("#faq").innerHTML = FAQ.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");

// revelação ao rolar (só nas seções institucionais)
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15});
document.querySelectorAll(".rv").forEach(el => io.observe(el));
