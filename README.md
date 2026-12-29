# EventHub
Application Angular pour consulter les événements d'une association étudiante, les filtrer et gérer des favoris.

## Versions
Angular 21, Node.js

## Installation et lancement
    npm install
    npm start
Puis ouvrir http://localhost:4200

## Composants
- Header : titre et menu de navigation.
- EventList : affiche la liste, gère le filtre et les favoris.
- EventCard : présente un événement et signale le clic sur favori.
- EventDetails : affiche l'événement correspondant à l'id de la route.
- About : présente l'application (chargement différé).
- NotFound : s'affiche pour une URL inconnue.

## Fonctionnalités
Liste, filtre par catégorie, favoris avec compteur, détail, routage, lazy loading, design responsive.

## Captures
![Liste](screenshots/liste.png)
![Détail](screenshots/detail.png)
![À propos](screenshots/about.png)
