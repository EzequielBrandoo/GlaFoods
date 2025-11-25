const listaComidasEl = document.getElementById("listaComidas");
const multiplicadorEl = document.getElementById("multiplicador");
const tituloTabelaEl = document.getElementById("tituloTabela");
const tituloInfoEl = document.getElementById("tituloInfo");
const tabelaEl = document.getElementById("tabela");
const tabelaCorpoEl = document.getElementById("tabelaCorpo");

let currentRecipe = null;

function mountMenu() {
  listaComidasEl.innerHTML = "";
  Object.keys(banco).forEach(nome => {

    const btn = document.createElement("div");
    btn.className = "recipeBtn";

    const receitaData = banco[nome][0];
    const thumb = document.createElement("img");
    thumb.className = "recipeThumb";
    thumb.src = receitaData.receitaImg || "imagens/placeholder.png";

    const textWrap = document.createElement("div");
    textWrap.className = "recipeText";

    const nameDiv = document.createElement("div");
    nameDiv.className = "recipeName";
    nameDiv.textContent = nome;

    const metaDiv = document.createElement("div");
    metaDiv.className = "recipeMeta";

    const lvlIcon = document.createElement("img");
    lvlIcon.className = "iconSmall";
    lvlIcon.src = "imagens/lvl.png";

    const cdIcon = document.createElement("img");
    cdIcon.className = "iconSmall";
    cdIcon.src = "imagens/cd.png";

    const lvlText = document.createElement("span");
    lvlText.className = "smallMuted";
    lvlText.textContent = `Lvl ${receitaData.lvl}`;

    const cdText = document.createElement("span");
    cdText.className = "smallMuted";
    cdText.textContent = `${receitaData.cd}s`;

    metaDiv.appendChild(lvlIcon);
    metaDiv.appendChild(lvlText);
    metaDiv.appendChild(cdIcon);
    metaDiv.appendChild(cdText);

    textWrap.appendChild(nameDiv);
    textWrap.appendChild(metaDiv);

    btn.appendChild(thumb);
    btn.appendChild(textWrap);

    btn.addEventListener("click", () => {
      showRecipe(nome);
    });

    listaComidasEl.appendChild(btn);
  });
}

function showRecipe(nome) {
  currentRecipe = nome;

  const sample = banco[nome][0];
  tituloTabelaEl.textContent = nome;

  tituloInfoEl.classList.remove("hidden");
  tituloInfoEl.innerHTML = `
    <img class="iconSmall" src="imagens/lvl.png">
    <span class="smallMuted">Lvl ${sample.lvl}</span>

    <img class="iconSmall" src="imagens/cd.png">
    <span class="smallMuted">${sample.cd}s</span>
  `;

  tabelaEl.style.display = "table";
  renderTable(nome);
}

function renderTable(nome) {
  tabelaCorpoEl.innerHTML = "";
  const mult = Number(multiplicadorEl.value) || 1;

  banco[nome].forEach(row => {
    const tr = document.createElement("tr");

    const qtdMult = row.quantidade * mult;
    const valorTotal = qtdMult * row.valor;

    const itemTd = document.createElement("td");
    itemTd.className = "itemCell";

    const img = document.createElement("img");
    img.className = "itemIcon";
    img.src = row.imgItem || "imagens/placeholder-item.png";

    itemTd.appendChild(img);

   const nameSpan = document.createElement("div");
    nameSpan.textContent = row.item;
    itemTd.appendChild(nameSpan);

    const qtdTd = document.createElement("td");
    qtdTd.textContent = row.quantidade;

    const qtdMultTd = document.createElement("td");
    qtdMultTd.textContent = qtdMult;

    const valorUnitTd = document.createElement("td");
    valorUnitTd.textContent = row.valor;

    const valorTotalTd = document.createElement("td");
    valorTotalTd.classList.add("valorTotalCell");
    valorTotalTd.textContent = formatarNumero(valorTotal);

    tr.appendChild(itemTd);
    tr.appendChild(qtdTd);
    tr.appendChild(qtdMultTd);
    tr.appendChild(valorUnitTd);
    tr.appendChild(valorTotalTd);

    tabelaCorpoEl.appendChild(tr);
  });

  calcularTotalGeral();
}

function calcularTotalGeral() {
  let soma = 0;

  document.querySelectorAll(".valorTotalCell").forEach(cell => {
    soma += Number(cell.textContent) || 0;
  });

  document.getElementById("totalGeral").textContent = formatarNumero(soma);

}

function formatarNumero(num) {
  return Number.isInteger(num) ? num : num.toFixed(2);
}

multiplicadorEl.addEventListener("input", () => {
  if (currentRecipe) renderTable(currentRecipe);
});

document.addEventListener("DOMContentLoaded", () => mountMenu());
