const $ = s => document.querySelector(s);
const G = window.GAMES;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

$("#games").innerHTML = G.map((g, i) => {
  const play = g.embed
    ? `<button class="play" type="button" data-play="${i}">Jogar</button>`
    : `<a class="play" href="${esc(g.url)}" target="_blank" rel="noopener">Jogar</a>`;
  const evo = g.evolution ? `<div class="evo"><h3>Vendo ele nascer</h3><ol>${g.evolution.map(e =>
    `<li><img src="${esc(e.src)}" alt="" loading="lazy"><p><time>${esc(e.label)}</time> ${esc(e.note)}</p></li>`).join("")}</ol></div>` : "";
  return `<section class="game ${esc(g.theme)}" id="${esc(g.id)}"><div class="in">
    <div class="shot"><img src="${esc(g.image)}" alt="${esc(g.alt)}" ${i ? 'loading="lazy"' : ""}></div>
    <div class="txt"><time datetime="${esc(g.date)}">${esc(g.when)}</time>
      <h2>${esc(g.name)}</h2><p class="hook">${esc(g.hook)}</p><p>${esc(g.text)}</p>
      ${g.learned ? `<p class="learned"><strong>O que aprendi aqui</strong>${esc(g.learned)}</p>` : ""}
      <p class="stack">${esc(g.stack)}</p>
      <div class="acts">${play}<a href="${esc(g.repo)}" target="_blank" rel="noopener">Ver o código</a></div>
    </div>${evo}</div></section>`;
}).join("");

/* marcadores posicionados pela data real; a régua vai do 1º mês ao fim do último */
const d0 = new Date(G[0].date.slice(0, 7) + "-01T00:00"), last = new Date(G.at(-1).date + "T00:00");
const d1 = new Date(last.getFullYear(), last.getMonth() + 1, 1);
const months = [];
for (let d = new Date(d0); d < d1; d.setMonth(d.getMonth() + 1)) months.push(d.toLocaleDateString("pt-BR", { month: "long" }));
$(".months").innerHTML = months.map(m => `<span>${m}</span>`).join("");
$(".months").style.gridTemplateColumns = `repeat(${months.length},1fr)`;
$("#track").insertAdjacentHTML("beforeend", G.map(g =>
  `<a class="mark ${esc(g.theme)}" href="#${esc(g.id)}" style="--x:${(new Date(g.date + "T00:00") - d0) / (d1 - d0)}"><span>${esc(g.name)}</span></a>`).join(""));

const P = $("#player"), F = $("#frame");
document.addEventListener("click", e => {
  const b = e.target.closest("[data-play]"); if (!b) return;
  const g = G[b.dataset.play];
  $("#pTitle").textContent = g.name; $("#pTab").href = g.url; F.src = g.url; P.showModal();
});
$("#pClose").onclick = () => P.close();
P.addEventListener("close", () => { F.src = "about:blank"; });
$("#pFull").onclick = () => F.requestFullscreen?.();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
