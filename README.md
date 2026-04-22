🚀 Gestionnaire de Catégories et Produits
Une application web moderne conçue avec React 18 et TailwindCSS v4 pour gérer efficacement un inventaire de produits organisé par catégories.
 <img width="1035" height="348" alt="image" src="https://github.com/user-attachments/assets/ce367017-616f-4dca-acb3-dac8fe28fedf" />
  <br/>
  <p align="center">
<img width="636"  height="475" alt="image" src="https://github.com/user-attachments/assets/9f2dc6fa-fdca-4cd3-92ac-757459c9d07c" />
  </p> <br/>
🛠️ Technologies Utilisées
Frontend : React 18 (Vite.js)

Design : TailwindCSS v4 (Styling moderne et rapide)

State Management : Hooks React (useState, useEffect)

Logique : JavaScript ES6+

📂 Architecture du Projet

```text
src/
├── components/         # Composants réutilisables
│   ├── categories/     # Formulaires et listes de catégories
│   └── products/       # Formulaires et listes de produits
├── pages/              # Vues principales de l'application
│   ├── CategoriesPage.jsx
│   └── ProductsPage.jsx
└── App.jsx             # Racine et gestion du state global
```
<br/>
🌟 Fonctionnalités Principales
📁 Gestion des Catégories
CRUD Complet : Ajouter, modifier (édition directe) et supprimer des catégories.

Validation : Empêche l'ajout de catégories vides.

Interface Intuitive : Affichage d'un message si aucune catégorie n'est présente.

📦 Gestion des Produits
Détails Riches : Ajout de produits avec nom, prix et association à une catégorie.

Liaison de Données (Data Join) : Chaque produit est lié à une categoryId. L'application affiche dynamiquement le nom de la catégorie correspondante dans la liste.

Actions : Modification et suppression simplifiées.

💡 Concepts React Mis en Pratique
Props : Communication ascendante et descendante entre composants.

State Lifting : Remontée de l'état pour synchroniser les produits et les catégories.

Manipulation de Tableaux : Utilisation intensive de .map(), .filter() et .find().

Rendu Conditionnel : Gestion des états vides et des formulaires d'édition.

📝 Note de l'auteur
Ce projet a été réalisé dans le cadre de mon apprentissage du développement Full Stack, avec un focus particulier sur la logique de liaison de données côté client. 
