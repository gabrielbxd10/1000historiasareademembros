/* ===================================================================
   1000 HISTÓRIAS BÍBLICAS — DADOS E LÓGICA
   -------------------------------------------------------------------
   COMO EDITAR (super fácil):
   - Em cada item troque:
       titulo   -> nome que aparece no card
       sub      -> textinho de baixo (ex.: "12 vídeos")
       img      -> caminho/URL da sua imagem (ex.: "img/arca.jpg")
                   deixe "" para usar o emoji + gradiente placeholder
       link     -> para onde o card leva quando clicado
       icone    -> emoji mostrado enquanto não houver imagem
   =================================================================== */

/* ---------- 20 TEMAS EDUCATIVOS (ABA INÍCIO) ---------- */
const TEMAS = [
  { titulo: "Antigo Testamento 1", sub: "Conteúdo", img: "https://i.imgur.com/ikXd6F0.png", link: "https://drive.google.com/drive/folders/1fR3biSKSeYnwiU00MPuMeMheDBB9dvpc?usp=sharing", icone: "📜" },
  { titulo: "Antigo Testamento 2", sub: "Conteúdo", img: "https://i.imgur.com/KwYpC4r.png", link: "https://drive.google.com/drive/folders/1mH9eeOQ3kE_ocpvVUI_oZF0aL8f-wHFs?usp=sharing", icone: "📜" },
  { titulo: "Novo Testamento 1",   sub: "Conteúdo", img: "https://i.imgur.com/0HuF7YC.png", link: "https://drive.google.com/drive/folders/1hbCe5W9izVESQkc74eBeIA-dLooHtxDb?usp=sharing", icone: "✝️" },
  { titulo: "Novo Testamento 2",   sub: "Conteúdo", img: "https://i.imgur.com/SF79WLM.png", link: "https://drive.google.com/drive/folders/15xyIjSWgbRzvEHD7eUgKrFQ5xTJg-R-Q?usp=sharing", icone: "✝️" },
  { titulo: "Honestidade",         sub: "Conteúdo", img: "https://i.imgur.com/8ucNfQ1.png", link: "https://drive.google.com/drive/folders/1rkj5DAV5I60M5DzwcSKNl0gqTzB-sSyD?usp=sharing", icone: "🤝" },
  { titulo: "Mansidão",            sub: "Conteúdo", img: "https://i.imgur.com/3KBoddw.png", link: "https://drive.google.com/drive/folders/1izMgxSZj-65dNTnu3eBdn6yh5UtoD9hG?usp=sharing", icone: "🕊️" },
  { titulo: "Alegria",             sub: "Conteúdo", img: "https://i.imgur.com/Lq5GMv0.png", link: "https://drive.google.com/drive/folders/1eU_cOTuTawBVMTE757NGHo4RXnzW_Ogl?usp=sharing", icone: "😊" },
  { titulo: "Generosidade",        sub: "Conteúdo", img: "https://i.imgur.com/EeNppV0.png", link: "https://drive.google.com/drive/folders/1392xopVInJl9fepex31RE55ll_8cTrif?usp=sharing", icone: "🎁" },
  { titulo: "Paciência",           sub: "Conteúdo", img: "https://i.imgur.com/pnyEOzJ.png", link: "https://drive.google.com/drive/folders/1izjZtDPf5uuuKunHiejCyqoriKuk273F?usp=sharing", icone: "⏳" },
  { titulo: "Esperança",           sub: "Conteúdo", img: "https://i.imgur.com/oyzEkjS.png", link: "https://drive.google.com/drive/folders/1luFP_rjZpxrrAXmihxteCfi-QzB4PVuc?usp=sharing", icone: "🌅" },
  { titulo: "Amor",                sub: "Conteúdo", img: "https://i.imgur.com/ORyeztA.png", link: "https://drive.google.com/drive/folders/1LIYtn1_b83fm2YjtySJpIdph3Nn5UVn8?usp=sharing", icone: "❤️" },
  { titulo: "Humildade",           sub: "Conteúdo", img: "https://i.imgur.com/VlENGcK.png", link: "https://drive.google.com/drive/folders/1U2y39xgdRnvi3wjdFPIxKum-8zcE6vKg?usp=sharing", icone: "🙏" },
  { titulo: "Perdão",              sub: "Conteúdo", img: "https://i.imgur.com/om2UebX.png", link: "https://drive.google.com/drive/folders/1y-RqC3ZuvBeSYK36aVxYmEwZVbApOW7A?usp=sharing", icone: "🤲" },
  { titulo: "Sabedoria",           sub: "Conteúdo", img: "https://i.imgur.com/bUvf5dy.png", link: "https://drive.google.com/drive/folders/18mfrhO3r4-CittOrzfqI5V22sN6SZHKm?usp=sharing", icone: "💡" },
  { titulo: "Bondade",             sub: "Conteúdo", img: "https://i.imgur.com/vkDppjG.png", link: "https://drive.google.com/drive/folders/1RuE99OT-H5DKqS1ysk4Yxxx-7xkWfPmW?usp=sharing", icone: "💛" },
  { titulo: "Fidelidade",          sub: "Conteúdo", img: "https://i.imgur.com/47aaW4F.png", link: "https://drive.google.com/drive/folders/19baJk5drwJkDGAlFFFD2Rg0HuWsg-YN4?usp=sharing", icone: "🛡️" },
  { titulo: "Coragem",             sub: "Conteúdo", img: "https://i.imgur.com/UsQvzg8.png", link: "https://drive.google.com/drive/folders/1ManlGSYR86dI2XbRiavBoPQqJZokBTGd?usp=sharing", icone: "🦁" },
  { titulo: "Fé",                  sub: "Conteúdo", img: "https://i.imgur.com/8EhrKGK.png", link: "https://drive.google.com/drive/folders/1BCLm7CCrsT2ShDCNVysEd4YmOZJ8a6eG?usp=sharing", icone: "⭐" },
  { titulo: "Gratidão",            sub: "Conteúdo", img: "https://i.imgur.com/wwRjYmy.png", link: "https://drive.google.com/drive/folders/1mchc_sREuObi-2iTq3J37puCCRg0r-Dx?usp=sharing", icone: "🙌" },
  { titulo: "Obediência",          sub: "Conteúdo", img: "https://i.imgur.com/NTCmdXQ.png", link: "https://drive.google.com/drive/folders/13EkqJ-gDaWxvsluRBXlE9rynIAN9M7jV?usp=sharing", icone: "✅" },
];

/* ---------- BÔNUS (ABA BÔNUS) ---------- */
const BONUS = [
  { titulo: "Mapa Mental 10 Mandamentos", sub: "Bônus", img: "https://i.imgur.com/RBXACuI.png", link: "https://drive.google.com/file/d/1WU2q68flAyo3qzfzRKMBD8f3xcLGhN8S/view?usp=sharing", icone: "🗺️" },
  { titulo: "Devocional Infantil",         sub: "Bônus", img: "https://i.imgur.com/oVXYO9R.png", link: "https://drive.google.com/file/d/1ucVd_qHw6Nvgqzy2UKKA08DGwB2iG9ev/view?usp=sharing", icone: "📖" },
  { titulo: "Salmos e Versículos",         sub: "Bônus", img: "https://i.imgur.com/xeY739b.png", link: "https://drive.google.com/file/d/15YzJuWdyhzn_piB4LKYjkzc_016ssMSn/view?usp=sharing", icone: "📜" },
  { titulo: "Potinho da Fé",               sub: "Bônus", img: "https://i.imgur.com/8UhUBfJ.png", link: "https://drive.google.com/file/d/1EI-q7FssJvGrYC8_qrtK-GeRn6CYzv2o/view?usp=sharing", icone: "🫙" },
];

/* ---------- MAIS CONTEÚDOS: atualmente "em breve" (ver index.html) ---------- */

/* ---------- GRADIENTES PLACEHOLDER (rotativos) ---------- */
const GRADIENTS = [
  "linear-gradient(135deg,#6d28d9,#db2777)",
  "linear-gradient(135deg,#2563eb,#06b6d4)",
  "linear-gradient(135deg,#f5a623,#ef4444)",
  "linear-gradient(135deg,#10b981,#3b82f6)",
  "linear-gradient(135deg,#8b5cf6,#ec4899)",
  "linear-gradient(135deg,#f59e0b,#d97706)",
];

/* ---------- RENDERIZAÇÃO DOS CARDS ---------- */
function criarCard(item, indice) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = item.link || "#";
  a.target = item.link && item.link !== "#" ? "_blank" : "_self";
  a.rel = "noopener";

  const fundo = item.img
    ? `background-image:url('${item.img}')`
    : `background-image:${GRADIENTS[indice % GRADIENTS.length]}`;

  a.innerHTML = `
    <div class="card-thumb" style="${fundo}">
      <span class="card-num">${indice + 1}</span>
      ${item.img ? "" : `<span class="card-ico">${item.icone || "📘"}</span>`}
      <span class="card-play">▶</span>
      <div class="card-overlay">
        <span class="card-title">${item.titulo}</span>
        ${item.sub ? `<span class="card-sub">${item.sub}</span>` : ""}
      </div>
    </div>
    <div class="card-body">
      <span class="card-access">Acessar conteúdo →</span>
    </div>
  `;
  return a;
}

function preencherGrid(idGrid, lista) {
  const grid = document.getElementById(idGrid);
  if (!grid) return;
  lista.forEach((item, i) => grid.appendChild(criarCard(item, i)));
}

preencherGrid("grid-temas", TEMAS);
preencherGrid("grid-bonus", BONUS);

/* ---------- TROCA DE ABAS (3 HOLDERS) ---------- */
const botoes = document.querySelectorAll(".tab-btn");
const paineis = document.querySelectorAll(".tab-panel");

botoes.forEach((btn) => {
  btn.addEventListener("click", () => {
    const alvo = btn.dataset.tab;

    botoes.forEach((b) => b.classList.toggle("active", b === btn));
    paineis.forEach((p) => p.classList.toggle("active", p.id === alvo));

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
