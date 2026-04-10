// 1. Récupérer les travaux
async function fetchWorks() {
  const response = await fetch("http://localhost:5678/api/works");
  return await response.json();
}

// 2. Afficher les travaux
function displayWorks(works) {
  const gallery = document.querySelector(".gallery");
  gallery.innerHTML = "";

  works.forEach(work => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    const caption = document.createElement("figcaption");

    img.src = work.imageUrl;
    caption.textContent = work.title;

    figure.appendChild(img);
    figure.appendChild(caption);
    gallery.appendChild(figure);
  });
}

// Point d'entrée de l'application
async function init() {
  const works = await fetchWorks();
  displayWorks(works);
}

init();

// --- Création des filtres ---
const portfolioSection = document.querySelector("#portfolio");
const gallery = document.querySelector(".gallery");

const filtersContainer = document.createElement("div");
filtersContainer.classList.add("filters");

portfolioSection.insertBefore(filtersContainer, gallery);

// --- Bouton Tous ---
const btnTous = document.createElement("button");
btnTous.textContent = "Tous";
btnTous.classList.add("filter-btn");
btnTous.dataset.category = "0";

filtersContainer.appendChild(btnTous);

// --- Récupérer les catégories ---
async function récupérerCatégories() {
  const response = await fetch("http://localhost:5678/api/categories");
  return await response.json();
}

// --- Créer les boutons de filtre pour chaque catégorie ---
async function créerFiltres() {
  const catégories = await récupérerCatégories();
  catégories.forEach(catégorie => {
    const btn = document.createElement("button");
    btn.textContent = catégorie.name;
    btn.classList.add("filter-btn");
    btn.dataset.category = catégorie.id;
    filtersContainer.appendChild(btn)
  });
} 

créerFiltres();

// --- Ajouter les événements de filtre ---
filtersContainer.addEventListener("click", async (event) => {
  if (event.target.classList.contains("filter-btn")) {
    const categoryId = event.target.dataset.category;
    const works = await fetchWorks();
    if (categoryId === "0") {
      displayWorks(works);
    } else {
      const filteredWorks = works.filter(work => work.categoryId == categoryId);
      displayWorks(filteredWorks);
    } 
  }
});

