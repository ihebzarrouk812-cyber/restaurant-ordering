# Étoile Bleue · Commande en ligne et réservation

> Projet de démonstration. Le restaurant, ses coordonnées et ses avis sont fictifs.

Site de commande en ligne et de réservation de table, développé avec **React 18** et **Vite 5**.

## Fonctionnalités

- Carte interactive par catégories, avec recherche
- Panier persistant (conservé après rechargement de la page)
- Commande en **livraison** ou **à emporter / drive**, avec date et créneau horaire
- Frais et minimum de livraison paramétrables
- Formulaire de **réservation de table** : emplacement, occasion, groupes
- Transmission des commandes et réservations à l'établissement sur **WhatsApp**, message déjà rédigé
- Statut ouvert / fermé en temps réel
- Site adapté aux mobiles et accessible (navigation au clavier, libellés, contrastes)

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou plus récent (version LTS conseillée)

## Installation et lancement

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # lance le site en local sur http://localhost:5173
```

## Mise en production

```bash
npm run build    # génère le site optimisé dans le dossier dist/
```

Le dossier `dist/` peut être hébergé sur Netlify, Vercel, GitHub Pages ou n'importe quel hébergeur statique.

## Personnalisation

| Élément | Fichier |
|---|---|
| Coordonnées, horaires, numéro WhatsApp, frais de livraison | `src/config.js` |
| Plats, descriptions, prix, catégories | `src/data/menu.js` |
| Couleurs et typographies | `src/styles/global.css` (variables `:root`) |
| Textes des messages WhatsApp | `src/utils/whatsapp.js` |

> Les prix et certains plats de la carte sont indicatifs et doivent être validés par l'établissement.

## Structure

```
src/
├── App.jsx                  Assemblage des sections
├── main.jsx                 Point d'entrée
├── config.js                Paramètres de l'établissement
├── data/menu.js             Carte
├── context/
│   ├── CartContext.jsx      État du panier (useReducer + localStorage)
│   └── ToastContext.jsx     Notifications
├── utils/
│   ├── format.js            Prix, dates, créneaux, validation
│   └── whatsapp.js          Construction des messages
├── components/              Header, Hero, Menu, CartDrawer, Reservation, Contact…
└── styles/global.css
```
