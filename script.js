const products = {
  uid: [
    ["110 Diamonds", 4400], ["210 Diamonds", 9800], ["310 Diamonds", 13000],
    ["420 Diamonds", 18000], ["530 Diamonds", 23000], ["630 Diamonds", 27000],
    ["730 Diamonds", 32000], ["1 080 Diamonds", 45000], ["1 500 Diamonds", 63000],
    ["2 200 Diamonds", 90000]
  ],
  largage: [["Largage 0.99 $", 4800], ["Largage 1.99 $", 7800]],
  abonnement: [["Weekly Lite", 3000], ["Weekly", 8200], ["Monthly", 40000]],
  levelup: [["120 Diamonds – Level Up", 3000], ["200 Diamonds – Level Up", 3800], ["350 Diamonds – Level Up", 5500]]
};
const categoryNames = {uid:"Diamants UID", largage:"Largage par compte", abonnement:"Abonnement par compte", levelup:"Level Up"};
let currentCategory = "uid";
let selectedProduct = products.uid[0];

const money = value => new Intl.NumberFormat("fr-FR").format(value) + " Ar";
const grid = document.getElementById("productGrid");
const offerSelect = document.getElementById("offerSelect");
const categorySelect = document.getElementById("categorySelect");

function renderProducts(category) {
  currentCategory = category;
  selectedProduct = products[category][0];
  grid.innerHTML = "";
  products[category].forEach((product, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "product-card" + (index === 0 ? " selected" : "");
    card.innerHTML = `<span class="product-gem">💎</span><span class="product-name"></span><strong class="product-price"></strong><span class="product-action">Choisir cette offre →</span>`;
    card.querySelector(".product-name").textContent = product[0];
    card.querySelector(".product-price").textContent = money(product[1]);
    card.addEventListener("click", () => {
      document.querySelectorAll(".product-card").forEach(item => item.classList.remove("selected"));
      card.classList.add("selected");
      selectedProduct = product;
      offerSelect.value = String(index);
      updateSummary();
      document.getElementById("commande").scrollIntoView({behavior:"smooth", block:"start"});
    });
    grid.appendChild(card);
  });
  offerSelect.innerHTML = products[category].map((p,i) => `<option value="${i}">${p[0]} — ${money(p[1])}</option>`).join("");
  categorySelect.value = category;
  updateFields();
  updateSummary();
}
function updateFields() {
  const label = document.getElementById("playerInfoLabel");
  const input = document.getElementById("playerInfo");
  const isUid = currentCategory === "uid";
  label.textContent = isUid ? "UID Free Fire" : "Informations du compte";
  input.placeholder = isUid ? "Entrez votre UID Free Fire" : "Indiquez les informations nécessaires";
  document.getElementById("lookupBtn").style.display = isUid ? "inline-flex" : "none";
  document.getElementById("lookupResult").textContent = isUid
    ? "La recherche automatique du nom nécessite une API officielle connectée."
    : "Pour cette offre, les modalités du compte seront confirmées avec le vendeur.";
}
function updateSummary() {
  const product = selectedProduct;
  document.getElementById("priceDisplay").textContent = money(product[1]);
  document.getElementById("summaryProduct").textContent = product[0];
  document.getElementById("summaryCategory").textContent = categoryNames[currentCategory];
  document.getElementById("summaryPrice").textContent = money(product[1]);
  document.getElementById("summaryTotal").textContent = money(product[1]);
  const msg = `Bonjour SAIA TOP UP MANAKARA, je souhaite commander : ${product[0]} (${money(product[1])}).`;
  document.getElementById("whatsappOrder").href = "https://wa.me/261382833982?text=" + encodeURIComponent(msg);
}
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  renderProducts(tab.dataset.category);
}));
categorySelect.addEventListener("change", () => {
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.category === categorySelect.value));
  renderProducts(categorySelect.value);
});
offerSelect.addEventListener("change", () => {
  selectedProduct = products[currentCategory][Number(offerSelect.value)];
  document.querySelectorAll(".product-card").forEach((card,i) => card.classList.toggle("selected", i === Number(offerSelect.value)));
  updateSummary();
});
document.getElementById("lookupBtn").addEventListener("click", () => {
  const uid = document.getElementById("playerInfo").value.trim();
  const result = document.getElementById("lookupResult");
  if (!uid) {
    result.textContent = "Veuillez saisir votre UID Free Fire.";
    result.classList.add("warning");
    return;
  }
  result.textContent = "UID saisi : " + uid + ". La recherche réelle du pseudo n'est pas active : connectez une API officielle du fournisseur côté serveur.";
  result.classList.add("warning");
});
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.getElementById("buyerName").value.trim();
  const player = document.getElementById("playerInfo").value.trim();
  const method = document.getElementById("paymentMethod").value;
  const ref = document.getElementById("transactionRef").value.trim();
  const file = document.getElementById("proofFile").files[0];
  const message = `Bonjour SAIA TOP UP MANAKARA !%0ACommande : ${selectedProduct[0]}%0APrix : ${money(selectedProduct[1])}%0ANom : ${name}%0AUID / Compte : ${player}%0APaiement : ${method}%0ARéférence : ${ref || "À communiquer"}%0APreuve : ${file ? "Fichier sélectionné (" + file.name + "), à joindre dans WhatsApp" : "Non jointe"}`;
  document.getElementById("formMessage").textContent = "Votre récapitulatif est prêt. WhatsApp va s'ouvrir : joignez manuellement la capture d'écran avant d'envoyer.";
  window.open("https://wa.me/261382833982?text=" + message, "_blank", "noopener");
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts("uid");
