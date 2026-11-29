(function () {
  "use strict";

  const conteudo = document.getElementById("conteudo");
  const botaoTodas = document.getElementById("todas");

  /* ---------- utilidades ---------- */
  function esc(t) {
    return t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  // transforma "kui‿és" em kui<span class="liga">‿</span>és
  function linhas(t) {
    return esc(t).replace(/\n/g, "<br>");
  }
  function pronuncia(t) {
    return linhas(t).replace(/‿/g, '<span class="liga" aria-hidden="true">‿</span>');
  }

  const SINAL = { V: "℣", R: "℟" };

  function verso(v, i, o) {
    if (v.secao) return `<h3 class="secao" id="${o.id}-s${i}">${esc(v.secao)}<span lang="la">${esc(v.secaoLatim || "")}</span></h3>`;
    if (v.rubrica) return `<p class="rubrica">${esc(v.rubrica)}</p>`;
    const s = v.vr ? `<span class="vr" aria-label="${v.vr === "V" ? "versículo" : "resposta"}">${SINAL[v.vr]}</span>` : "";
    return `
      <div class="verso${v.vr ? " com-vr" : ""}">
        ${s}
        <p class="pt">${linhas(v.pt)}</p>
        <p class="la" lang="la">${linhas(v.la)}</p>
        <p class="pr">${pronuncia(v.pr)}</p>
      </div>`;
  }

  // atalhos para as partes (horas, coroas…) quando a oração tem subtítulos
  function indice(o) {
    const s = o.versos.map((v, i) => [v, i]).filter(([v]) => v.secao);
    if (s.length < 2) return "";
    return `<nav class="indice">${s.map(([v, i]) =>
      `<a href="#${o.id}-s${i}" data-alvo="${o.id}-s${i}">${esc(v.secao)}</a>`).join("")}</nav>`;
  }

  // ordem alfabética pelo nome em português
  ORACOES.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));

  /* ---------- lista com orações que se expandem ---------- */
  conteudo.innerHTML = ORACOES.map(o => `
    <section class="oracao" id="${o.id}">
      <button type="button" class="cabeca" aria-expanded="false" aria-controls="corpo-${o.id}">
        <span class="nome">${esc(o.titulo)}</span>
        <span class="nome-la">${esc(o.tituloLatim)}</span>
        <span class="seta" aria-hidden="true">›</span>
      </button>
      <div class="corpo" id="corpo-${o.id}" hidden>
        ${o.nota ? `<p class="nota">${esc(o.nota)}</p>` : ""}
        ${indice(o)}
        ${o.versos.map((v, i) => verso(v, i, o)).join("")}
      </div>
    </section>`).join("");

  const secoes = [...conteudo.querySelectorAll(".oracao")];

  function abre(sec, aberta) {
    sec.querySelector(".cabeca").setAttribute("aria-expanded", aberta);
    sec.querySelector(".corpo").hidden = !aberta;
    sec.classList.toggle("aberta", aberta);
  }

  function atualizaBotao() {
    const todasAbertas = secoes.every(s => s.classList.contains("aberta"));
    botaoTodas.textContent = todasAbertas ? "Recolher todas" : "Expandir todas";
  }

  secoes.forEach(sec => {
    sec.querySelector(".cabeca").addEventListener("click", () => {
      abre(sec, !sec.classList.contains("aberta"));
      atualizaBotao();
    });
  });

  conteudo.addEventListener("click", e => {
    const a = e.target.closest(".indice a");
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.dataset.alvo).scrollIntoView({ behavior: "smooth" });
  });

  botaoTodas.addEventListener("click", () => {
    const abrir = !secoes.every(s => s.classList.contains("aberta"));
    secoes.forEach(s => abre(s, abrir));
    atualizaBotao();
  });

  // link direto, ex.: .../#credo abre o Credo
  function abrePeloEndereco() {
    const sec = document.getElementById(location.hash.slice(1));
    if (sec && sec.classList.contains("oracao")) {
      abre(sec, true);
      atualizaBotao();
      sec.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", abrePeloEndereco);
  abrePeloEndereco();
  atualizaBotao();

  /* ---------- tamanho da letra (guardado no aparelho) ---------- */
  const raiz = document.documentElement;
  let tam = 1.15;
  try { tam = parseFloat(localStorage.getItem("tam")) || tam; } catch (e) {}
  function aplicaTam() {
    raiz.style.setProperty("--tam", tam + "rem");
    try { localStorage.setItem("tam", tam); } catch (e) {}
  }
  document.getElementById("menor").onclick = () => { tam = Math.max(.85, +(tam - .1).toFixed(2)); aplicaTam(); };
  document.getElementById("maior").onclick = () => { tam = Math.min(2, +(tam + .1).toFixed(2)); aplicaTam(); };
  aplicaTam();

  /* ---------- modo offline ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
  }
})();
