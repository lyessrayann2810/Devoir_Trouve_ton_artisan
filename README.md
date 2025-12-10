# Trouve ton artisan – Application web front‑end

Ce dépôt contient une proposition de réalisation pour le devoir **« Trouve ton artisan »**. Il s’agit d’une application web statique qui permet de répertorier des artisans de la région Auvergne‑Rhône‑Alpes et de les contacter via un formulaire. Le projet respecte les grandes lignes de l’énoncé : maquettes adaptatives, site responsive et mobile‑first, code conforme aux bonnes pratiques d’accessibilité et d’ergonomie.

## Structure du projet

| Élément | Description |
|--------|-------------|
| `index.html` | Page d’accueil présentant les étapes pour trouver un artisan et les trois artisans du mois. |
| `batiment.html`, `services.html`, `fabrication.html`, `alimentation.html` | Pages listant les artisans par catégorie avec une barre de recherche (nom, spécialité ou ville). |
| `fiche.html` | Page de détail affichant les informations d’un artisan et un formulaire de contact. |
| `404.html` | Page d’erreur affichée lorsque l’ID d’un artisan n’existe pas. |
| `style.css` | Feuille de style utilisant la palette fournie dans l’énoncé et un design responsive. |
| `script.js` | Script JavaScript qui charge les données des artisans, affiche les listes, gère la recherche et le formulaire de contact. |
| `artisans.js` | Fichier contenant le tableau `ARTISANS` utilisé par le script (contient les informations de dix artisans). |
| `artisans.json` | Fichier JSON original des données (non utilisé par défaut mais fourni pour référence). |
| `favicon.png` | Icône utilisée comme favicon. |
| `404.png` | Illustration de la page 404. |
| `README.md` | Ce fichier explicatif. |

## Pré‑requis

Le site est une application statique et ne nécessite pas de serveur d’application ni de base de données. Les seules exigences sont :

1. Un navigateur moderne (Chrome, Firefox, Edge…) capable d’exécuter du JavaScript.
2. (Optionnel) Pour exécuter le site depuis un serveur local, un serveur HTTP minimal (ex. `python3 -m http.server`) peut être utilisé.

## Installation et lancement

1. Clonez ou téléchargez ce dépôt.
2. On ouvre le fichier `index.html` dans notre navigateur pour accéder à la page d’accueil.
3. Utilisez la navigation en haut de page pour consulter les différentes catégories d’artisans.
4. Cliquez sur un artisan pour accéder à sa fiche détaillée et utilisez le formulaire pour le contacter. Le formulaire ouvre le client mail de l’utilisateur via un lien `mailto:` avec l’adresse de l’artisan.

Pour éviter les restrictions de sécurité liées au protocole `file://`, il est recommandé d’exécuter le site via un petit serveur local :

```bash
cd trouve-ton-artisan-site
python3 -m http.server 8000
# puis ouvrez http://localhost:8000/index.html dans votre navigateur
```

## Pratiques de sécurité et d’accessibilité

Le développement s’appuie sur plusieurs bonnes pratiques :

- **Structure sémantique :** utilisation des balises `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>` et de titres hiérarchisés (`<h2>`, `<h3>`) pour améliorer l’accessibilité.
- **Design responsive et mobile‑first :** mise en page fluide basée sur Flexbox et CSS Grid qui s’adapte aux différentes tailles d’écran. La barre de navigation se réorganise en colonne sur mobile.
- **Palette et contrastes :** respect de la palette de couleurs fournie ; le contraste texte/fond est suffisant pour la lisibilité.
- **Formulaires accessibles :** chaque champ du formulaire de contact est associé à un `<label>` et possède l’attribut `required`. Les entrées sont validées côté client avant la construction du lien `mailto:`.
- **Liens sûrs :** les liens externes utilisent `rel="noopener"` afin de prévenir les attaques de type *reverse tabnabbing*.
- **Encodage des données utilisateur :** lors de la soumission du formulaire, les valeurs sont encodées via `encodeURIComponent` pour éviter l’injection de caractères spéciaux dans le lien `mailto:`.
- **Navigation protégée :** si l’ID passé dans l’URL ne correspond à aucun artisan, l’utilisateur est redirigé vers la page 404.

## Limitations et améliorations possibles

- Les données des artisans sont statiques (fichiers JavaScript/JSON). Dans une version évoluée, elles pourraient être chargées dynamiquement depuis une API REST sécurisée.
- La barre de recherche de la page d’accueil n’effectue pas de filtrage global. Il serait possible d’ajouter un affichage dynamique des résultats toutes catégories confondues.
- La police « Graphik » mentionnée dans l’énoncé n’est pas disponible en licence libre ; une police sans empattement de substitution a donc été utilisée.
- Aucun serveur d’envoi d’e‑mail n’étant disponible dans ce contexte, le formulaire déclenche une ouverture d’e‑mail via `mailto:`. Pour un environnement de production, un service back‑end serait nécessaire pour envoyer les messages et loger les requêtes.

---

