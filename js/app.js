(function () {
  "use strict";

  const conteudo = document.getElementById("conteudo");
  const voltar = document.getElementById("voltar");

  /* ---------- utilidades ---------- */
  function esc(t) {
    return t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  // transforma "kui‿és" em kui<span class="liga">‿</span>és
  function pronuncia(t) {
    return esc(t).replace(/‿/g, '<span class="liga" aria-hidden="true">‿</span>');
  }

  /* ---------- telas ---------- */
  function telaLista() {
    voltar.hidden = true;
    document.title = "Vita Orationis";
    conteudo.innerHTML =
      '<ul class="lista">' +
      ORACOES.map(o =>
        `<li><a href="#${o.id}">
           <span class="nome">${esc(o.titulo)}</span>
           <span class="nome-la">${esc(o.tituloLatim)}</span>
         </a></li>`
      ).join("") +
      "</ul>";
  }

  function telaOracao(o) {
    voltar.hidden = false;
    document.title = o.titulo + " · Vita Orationis";
    conteudo.innerHTML =
      `<div class="titulo">
         <span class="cruz">✠</span>
         <h2>${esc(o.titulo)}</h2>
         <p>${esc(o.tituloLatim)}</p>
       </div>` +
      o.versos.map(v =>
        `<div class="verso">
           <p class="pt">${esc(v.pt)}</p>
           <p class="la" lang="la">${esc(v.la)}</p>
           <p class="pr">${pronuncia(v.pr)}</p>
         </div>`
      ).join("");
    window.scrollTo(0, 0);
  }

  function rota() {
    const id = location.hash.replace("#", "");
    const o = ORACOES.find(x => x.id === id);
    o ? telaOracao(o) : telaLista();
  }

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

  window.addEventListener("hashchange", rota);
  rota();

  /* ---------- modo offline ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
  }
})();
