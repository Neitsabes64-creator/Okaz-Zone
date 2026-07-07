function setupHomeSelector() {
  const sectionSelect = document.getElementById("home-section-select");
  const sectionDescription = document.getElementById("home-section-description");

  if (!sectionSelect || !sectionDescription) {
    return;
  }

  const descriptions = {
    produits: "Retrouvez les produits d'occasion actuellement disponibles à la vente.",
    contact: "Une question sur un produit ou du matériel à proposer ? La page contact centralise les informations utiles."
  };

  sectionSelect.addEventListener("change", () => {
    sectionDescription.textContent = descriptions[sectionSelect.value] || "";
  });
}

function getProductById(id) {
  if (!window.produitsOkazZone) {
    return null;
  }

  return window.produitsOkazZone.find((produit) => produit.id === id);
}

function formatProductStatus(statut) {
  const labels = {
    disponible: "Disponible",
    reserve: "Réservé",
    vendu: "Vendu"
  };

  return labels[statut] || "Disponible";
}

function renderProductsList() {
  const productsContainer = document.getElementById("products-list");

  if (!productsContainer || !window.produitsOkazZone) {
    return;
  }

  productsContainer.innerHTML = window.produitsOkazZone.map((produit) => `
    <article class="product-card">
      <img class="product-image lightbox-image" src="${produit.imagePrincipale}" alt="${produit.nom}">
      <h3>${produit.nom}</h3>
      <div class="product-meta">
        <span class="tag">${produit.categorie}</span>
        <span class="tag">${produit.etat}</span>
        <span class="status ${produit.statut}">${formatProductStatus(produit.statut)}</span>
      </div>
      <div class="price">${produit.prix}</div>
      <p>${produit.descriptionCourte}</p>
      <a class="button" href="produit.html?id=${produit.id}">Voir la fiche produit</a>
    </article>
  `).join("");
}

function renderProductDetail() {
  const detailContainer = document.getElementById("product-detail");

  if (!detailContainer || !window.produitsOkazZone) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const produit = getProductById(params.get("id"));

  if (!produit) {
    detailContainer.innerHTML = `
      <div class="page-card">
        <h1>Produit introuvable</h1>
        <p class="page-intro">La fiche demandée n'existe pas ou n'est plus disponible.</p>
        <a class="button" href="produits.html">Retour aux produits</a>
      </div>
    `;
    return;
  }

  detailContainer.innerHTML = `
    <div class="page-card">
      <p class="eyebrow">${produit.categorie}</p>
      <h1>${produit.nom}</h1>
      <div class="product-meta">
        <span class="tag">${produit.etat}</span>
        <span class="tag">${produit.prix}</span>
        <span class="status ${produit.statut}">${formatProductStatus(produit.statut)}</span>
      </div>
      <img class="detail-main-image lightbox-image" src="${produit.imagePrincipale}" alt="${produit.nom}">
      <p class="page-intro">${produit.descriptionLongue}</p>
      <h2>Caractéristiques</h2>
      <ul class="features">
        ${produit.caracteristiques.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="gallery">
        ${produit.images.map((image) => `<img class="lightbox-image" src="${image}" alt="${produit.nom}">`).join("")}
      </div>
      <div class="product-actions">
        <a class="button outline" href="produits.html">Retour aux produits</a>
        <a class="button" href="contact.html">Contact</a>
      </div>
    </div>
  `;
}

function setupLightbox() {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Fermer l'image">×</button>
    <img class="lightbox-content" src="" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector(".lightbox-content");
  const closeButton = lightbox.querySelector(".lightbox-close");

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxImage.src = "";
    lightboxImage.alt = "";
  }

  document.addEventListener("click", (event) => {
    const image = event.target.closest(".lightbox-image");

    if (image) {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.classList.add("is-open");
      return;
    }

    if (event.target === lightbox || event.target === closeButton) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}

setupHomeSelector();
renderProductsList();
renderProductDetail();
setupLightbox();
