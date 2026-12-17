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
  // R forte (início de palavra e RR): vibrante, destacado em negrito e sublinhado
  function rForte(h) {
    return h
      .replace(/([rR])-([rR])/g, '<b class="rf">$1</b>-<b class="rf">$2</b>')
      .replace(/(^|[\s‿(“">])([rR])(?![^<]*<\/b>)/g, '$1<b class="rf">$2</b>');
  }
  function pronuncia(t) {
    // as sílabas ficam guardadas com hífen nos dados, mas não aparecem na leitura
    return rForte(linhas(t)).replace(/-/g, "")
      .replace(/‿/g, '<span class="liga" aria-hidden="true">‿</span>');
  }

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
                 "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const MESES_LA = ["Ianuarii", "Februarii", "Martii", "Aprilis", "Maii", "Iunii", "Iulii",
                    "Augusti", "Septembris", "Octobris", "Novembris", "Decembris"];

  // intenção do Papa para o mês atual (js/intencoes.js)
  function intencaoDoMes() {
    const hoje = new Date();
    const m = hoje.getMonth();
    const chave = hoje.getFullYear() + "-" + String(m + 1).padStart(2, "0");
    const i = (typeof INTENCOES !== "undefined") && INTENCOES[chave];
    const titulo = `<h3 class="secao">Intenção de ${MESES[m]}<span lang="la">Intentio mensis ${MESES_LA[m]}</span></h3>`;
    if (!i) return titulo + `<p class="rubrica">A intenção deste mês ainda não foi cadastrada.</p>`;
    return titulo + verso(i);
  }

  // outra oração repetida por inteiro (ex.: o Pai Nosso dentro do Rosário)
  function incluida(v) {
    const x = ORACOES.find(p => p.id === v.incluir);
    if (!x) return "";
    return `<p class="rotulo">${esc(x.titulo)}</p>` +
      x.versos.map((w, j) => verso(w, j, x)).join("") +
      (v.vezes ? `<p class="rubrica vezes">(${esc(v.vezes)})</p>` : "");
  }

  // uma dezena do Rosário: título do mistério + Pai Nosso, 10 Ave Marias, Glória, Ó meu Jesus
  function dezena(v, o) {
    return `<div class="dezena">
      <h4>${esc(v.ordem)}</h4>
      ${v.misterio ? `<p class="misterio">${esc(v.misterio)}</p>` : ""}
      ${v.meditacao ? `<p class="meditacao">${esc(v.meditacao)}</p>` : ""}
      ${v.referencia ? `<p class="referencia">${esc(v.referencia)}</p>` : ""}
      ${v.evangelho || v.oracaoMeditacao ? `
        <details class="medita">
          <summary>Ler meditação</summary>
          ${v.evangelho ? `<p class="meditacao evangelho">${esc(v.evangelho)}</p>` : ""}
          ${v.oracaoMeditacao ? `<p class="rotulo">Oração</p>` +
            v.oracaoMeditacao.split("\n\n").map(t => `<p class="meditacao">${esc(t)}</p>`).join("") : ""}
        </details>` : ""}
      ${o.dezena.map((w, j) => verso(w, j, o)).join("")}
    </div>`;
  }

  // indicações como "Ave Maria…" viram botões que abrem a oração completa ali mesmo
  const ATALHOS = {
    "Pelo Sinal da Santa Cruz": "sinal-da-cruz",
    "Pai Nosso": "pai-nosso",
    "Ave Maria": "ave-maria",
    "Glória ao Pai": "gloria",
    "Credo": "credo",
    "Salve Rainha": "salve-rainha"
  };
  function rubricaComAtalhos(t) {
    if (!t.trim().endsWith("…")) return null;
    const nomes = t.split("…").map(x => x.trim()).filter(Boolean);
    if (!nomes.length || !nomes.every(n => ATALHOS[n])) return null;
    return `<div class="atalhos">${nomes.map(n => {
      const x = ORACOES.find(p => p.id === ATALHOS[n]);
      if (!x) return `<p class="rubrica">${esc(n)}…</p>`;
      return `<details class="mostra">
        <summary>${esc(n)}…</summary>
        <div class="mostra-corpo">${x.versos.map((w, j) => verso(w, j, x)).join("")}</div>
      </details>`;
    }).join("")}</div>`;
  }

  /* ---------- pronúncia montada pelo dicionário (js/pronuncia.js) ---------- */
  let MODO = "editor";
  try { MODO = localStorage.getItem("pronuncia") === "collins" ? "collins" : "editor"; } catch (e) {}
  const PALAVRA = /[A-Za-zÀ-ÿæœÆŒ]+/g;
  function formaDe(w) {
    const e = (typeof PRONUNCIA !== "undefined") && PRONUNCIA[w.toLowerCase()];
    if (!e) return w;                       // palavra fora do dicionário: mostra o latim
    return (MODO === "collins" && e.collins) || e.editor;
  }
  function montaPr(v) {
    if (v.pr) return v.pr;                  // pronúncia fixa, escrita à mão
    const liga = new Set(v.liga || []);
    let out = "", ult = 0, n = 0;
    for (const m of v.la.matchAll(PALAVRA)) {
      let entre = v.la.slice(ult, m.index);
      if (n > 0 && liga.has(n - 1) && /^[ \t]+$/.test(entre)) entre = "‿";
      out += entre + formaDe(m[0]);
      ult = m.index + m[0].length; n++;
    }
    return out + v.la.slice(ult);
  }

  const REG = [];   // versos desenhados, para remontar a pronúncia ao trocar Editor/Collins
  const SINAL = { V: "℣", R: "℟" };

  function verso(v, i, o) {
    if (v.secao) return `<h3 class="secao" id="${o.id}-s${i}">${esc(v.secao)}<span lang="la">${esc(v.secaoLatim || "")}</span></h3>`;
    if (v.intencao) return intencaoDoMes();
    if (v.incluir) return incluida(v);
    if (v.ordem) return dezena(v, o);
    if (v.texto) return `<p class="explica">${esc(v.texto)}</p>`;
    if (v.rotulo) return `<p class="rotulo">${esc(v.rotulo)}</p>`;
    if (v.rubrica && v.vezes === true) return `<p class="rubrica vezes">${esc(v.rubrica)}</p>`;
    if (v.rubrica) { const at = rubricaComAtalhos(v.rubrica); if (at) return at; }
    if (v.rubrica) return `<p class="rubrica">${esc(v.rubrica)}</p>`;
    const s = v.vr ? `<span class="vr" aria-label="${v.vr === "V" ? "versículo" : "resposta"}">${SINAL[v.vr]}</span>` : "";
    return `
      <div class="verso${v.vr ? " com-vr" : ""}${v.destaque ? " destaque" : ""}" data-v="${REG.push(v) - 1}">
        ${s}
        <p class="pt">${linhas(v.pt)}</p>
        <p class="la" lang="la">${linhas(v.la)}</p>
        <p class="pr">${pronuncia(montaPr(v))}</p>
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
    <section class="oracao${o.curta ? " curta" : ""}" id="${o.id}">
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

  /* ---------- versão da pronúncia: Editor / Collins ---------- */
  const botaoModo = document.getElementById("modo");
  function mostraModo() {
    botaoModo.textContent = MODO === "collins" ? "Collins" : "Editor";
    botaoModo.classList.toggle("ativo", MODO === "collins");
  }
  botaoModo.addEventListener("click", () => {
    MODO = MODO === "collins" ? "editor" : "collins";
    try { localStorage.setItem("pronuncia", MODO); } catch (e) {}
    mostraModo();
    document.querySelectorAll(".verso[data-v]").forEach(el => {
      const v = REG[+el.dataset.v], pr = el.querySelector(".pr");
      if (v && pr) pr.innerHTML = pronuncia(montaPr(v));
    });
    montaDicionario();
  });
  mostraModo();

  /* ---------- página "Dicionário" ---------- */
  const dicPag = document.getElementById("dicionario");
  const dicLista = document.getElementById("dic-lista");
  const dicBusca = document.getElementById("dic-busca");
  function contaUsos() {
    const c = {};
    const soma = v => { if (v && v.la) for (const m of v.la.matchAll(PALAVRA)) { const k = m[0].toLowerCase(); c[k] = (c[k] || 0) + 1; } };
    ORACOES.forEach(o => { o.versos.forEach(soma); (o.dezena || []).forEach(soma); });
    if (typeof INTENCOES !== "undefined") Object.values(INTENCOES).forEach(soma);
    return c;
  }
  let USOS = null;
  function montaDicionario() {
    if (dicPag.hidden) return;
    USOS = USOS || contaUsos();
    const q = (dicBusca.value || "").trim().toLowerCase();
    const chaves = Object.keys(PRONUNCIA).filter(k => !q || k.includes(q)).sort((a, b) => a.localeCompare(b));
    const mostra = f => f ? pronuncia(f) : '<span class="vazio">—</span>';
    dicLista.innerHTML = `<p class="nota">${chaves.length} palavras</p>` +
      `<table><tr><th>Latim</th><th>Editor</th><th>Collins</th><th>Usos</th></tr>` +
      chaves.slice(0, 400).map(k => {
        const e = PRONUNCIA[k];
        return `<tr><td class="la">${esc(k)}</td><td class="pr">${mostra(e.editor)}</td><td class="pr">${mostra(e.collins)}</td><td>${USOS[k] || 0}</td></tr>`;
      }).join("") + `</table>` + (chaves.length > 400 ? `<p class="nota">Mostrando 400; use a busca para achar outras.</p>` : "");
  }
  dicBusca.addEventListener("input", montaDicionario);

  /* ---------- página "Como ler" ---------- */
  document.querySelectorAll(".como-ler .cor-pr").forEach(el => {
    if (!el.children.length) el.innerHTML = rForte(el.innerHTML).replace(/-/g, "");
  });
  const principal = document.getElementById("principal");
  const comoLer = document.getElementById("como-ler");
  const botaoAjuda = document.getElementById("ajuda");
  let rolagem = 0;

  function mostraAjuda(sim) {
    if (sim && comoLer.hidden) rolagem = window.scrollY;
    comoLer.hidden = !sim;
    principal.hidden = sim;
    botaoAjuda.setAttribute("aria-expanded", sim);
    botaoAjuda.classList.toggle("ativo", sim);
    window.scrollTo(0, sim ? 0 : rolagem);
  }
  function confereAjuda() {
    const h = location.hash;
    if (h === "#dicionario") {
      comoLer.hidden = true; principal.hidden = true; dicPag.hidden = false;
      window.scrollTo(0, 0); montaDicionario(); return;
    }
    dicPag.hidden = true;
    mostraAjuda(h === "#como-ler");
  }

  // o botão usa o endereço (#como-ler) para que o "voltar" do celular funcione
  botaoAjuda.addEventListener("click", () => {
    if (comoLer.hidden) location.hash = "como-ler";
    else history.back();
  });
  document.getElementById("fechar-ajuda").addEventListener("click", () => history.back());
  document.getElementById("fechar-dic").addEventListener("click", () => history.back());
  window.addEventListener("hashchange", confereAjuda);
  confereAjuda();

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

  /* ---------- versão (aparece no rodapé) ---------- */
  const VERSAO_SITE = "74";
  const elVersao = document.getElementById("versao");
  if (elVersao) elVersao.textContent = "versão " + VERSAO_SITE;

  /* ---------- modo offline ---------- */
  if ("serviceWorker" in navigator) {
    const tinhaControle = !!navigator.serviceWorker.controller;
    let recarregou = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (tinhaControle && !recarregou) { recarregou = true; location.reload(); }
    });
    window.addEventListener("load", () => {
      // pede ao aparelho para não apagar os arquivos guardados (uso sem internet)
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then(r => r.update()).catch(() => {});
    });
    // ao voltar para o app (celular), procura atualização
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible")
        navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {});
    });
  }
})();
