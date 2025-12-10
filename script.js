/*
 * Script principal du site "Trouve ton artisan".
 *
 * Ce fichier gère le chargement des données JSON, l'affichage des listes
 * d'artisans par catégorie, la sélection des artisans du mois et la
 * consultation du détail d'un artisan. Il met également en place la barre
 * de recherche sur les pages de liste et la soumission du formulaire de
 * contact sur la page de détail.
 */

// La liste des artisans est chargée depuis le fichier artisans.js. Celui‑ci
// définit la constante ARTISANS accessible dans le contexte global. Nous
// initialisons la variable locale artisans à partir de cette constante.
let artisans = [];

// Génère une chaîne de caractères de cinq étoiles à partir d'une note sur 5.
function renderStars(rating) {
  const fullStars = Math.round(rating);
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= fullStars ? '★' : '☆';
  }
  return stars;
}

// Affiche un tableau d'artisans dans le conteneur spécifié.
function displayArtisansList(list, container) {
  container.innerHTML = '';
  if (list.length === 0) {
    const msg = document.createElement('p');
    msg.textContent = 'Aucun artisan trouvé.';
    container.appendChild(msg);
    return;
  }
  list.forEach(artisan => {
    const card = document.createElement('a');
    card.className = 'artisan-card';
    card.href = `fiche.html?id=${artisan.id}`;
    card.innerHTML = `
      <h4>${artisan.name}</h4>
      <div class="stars">${renderStars(artisan.rating)}</div>
      <div class="specialty">${artisan.specialty}</div>
      <div class="city">${artisan.city}</div>
    `;
    container.appendChild(card);
  });
}

// Sélectionne les trois artisans ayant la meilleure note.
function getArtisansOfMonth() {
  // Triez par note décroissante puis prenez les 3 premiers
  const sorted = [...artisans].sort((a, b) => b.rating - a.rating);
  return sorted.slice(0, 3);
}

// Initialise l'accueil : affiche les étapes et les artisans du mois.
function initHome() {
  const monthContainer = document.getElementById('month-list');
  const featured = getArtisansOfMonth();
  displayArtisansList(featured, monthContainer);
}

// Initialise une page de catégorie en filtrant les artisans puis en mettant en
// place la recherche.
function initCategory(cat) {
  const listContainer = document.getElementById('list');
  const searchInput = document.getElementById('search');
  let current = artisans.filter(a => a.category.toLowerCase() === cat.toLowerCase());
  function updateList() {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = current.filter(a => {
      return (
        a.name.toLowerCase().includes(q) ||
        a.specialty.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q)
      );
    });
    displayArtisansList(filtered, listContainer);
  }
  searchInput.addEventListener('input', updateList);
  updateList();
}

// Initialise la page de détail : charge un artisan à partir de l'ID et
// configure le formulaire de contact.
function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const artisan = artisans.find(a => a.id === id);
  if (!artisan) {
    // Redirige vers la page 404 si l'artisan n'existe pas
    window.location.href = '404.html';
    return;
  }
  // Remplir les informations
  document.getElementById('artisan-name').textContent = artisan.name;
  document.getElementById('artisan-stars').textContent = renderStars(artisan.rating);
  document.getElementById('artisan-specialty').textContent = artisan.specialty;
  document.getElementById('artisan-city').textContent = artisan.city;
  document.getElementById('artisan-about').textContent = artisan.about;
  if (artisan.website && artisan.website !== '#') {
    const link = document.getElementById('artisan-website');
    link.href = artisan.website;
    link.textContent = artisan.website;
  } else {
    document.getElementById('website-section').style.display = 'none';
  }
  // Formulaire de contact
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const senderName = document.getElementById('sender-name').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!senderName || !subject || !message) {
      alert('Veuillez remplir tous les champs du formulaire.');
      return;
    }
    const mailto = `mailto:${artisan.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Bonjour ' + artisan.name + ',\n\n' + message + '\n\nDe la part de ' + senderName)}`;
    // Ouvre le client mail de l'utilisateur
    window.location.href = mailto;
  });
}

// Point d'entrée : charge les données puis initialise la page appropriée.
document.addEventListener('DOMContentLoaded', () => {
  // Si la constante ARTISANS existe (définie dans artisans.js), on
  // l'utilise directement. Cela évite les restrictions CORS du
  // chargement d'un fichier JSON en local.
  if (typeof ARTISANS !== 'undefined') {
    artisans = ARTISANS;
  }
  const body = document.body;
  if (body.id === 'home') {
    initHome();
  } else if (body.dataset.category) {
    initCategory(body.dataset.category);
  } else if (body.id === 'detail') {
    initDetail();
  }
});