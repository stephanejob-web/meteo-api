# Application Meteo

Application web de météo en temps réel construite avec React et Material UI.

## Apercu

Cette application permet de consulter la météo actuelle basée sur votre géolocalisation ou en recherchant une ville française.

## Technologies utilisees

### React 19
Framework JavaScript pour construire l'interface utilisateur avec une approche composants.

### Vite
Outil de build moderne et rapide pour le développement React. Choisi pour :
- Démarrage instantané du serveur de développement
- Hot Module Replacement (HMR) ultra-rapide
- Build de production optimisé

### Material UI (MUI) v7
Bibliothèque de composants UI basée sur Material Design. Utilisée pour :
- Design moderne et cohérent
- Composants prêts à l'emploi (Cards, Alerts, TextField, etc.)
- Système de thème et de styling intégré avec Emotion

### React Query (TanStack Query)
Gestion des états serveur et du cache. Avantages :
- Cache automatique des requêtes API
- Gestion simplifiée des états loading/error
- Refetch intelligent des données

## APIs utilisees

- **Open-Meteo API** : Données météorologiques gratuites et sans clé API
- **api-adresse.data.gouv.fr** : Recherche de villes et géocodage inverse (France)

## Fonctionnalites

- Géolocalisation automatique au démarrage
- Recherche de villes françaises avec autocomplétion
- Affichage des données météo actuelles :
  - Température réelle et ressentie
  - Humidité
  - Vitesse du vent
  - Précipitations

## Installation

```bash
# Cloner le projet
git clone <url-du-repo>

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build de production
npm run build
```

## Structure du projet

```
src/
├── components/
│   ├── WeatherCard.jsx    # Carte d'affichage météo
│   ├── SearchCity.jsx     # Barre de recherche
│   └── GeoLoading.jsx     # Loader géolocalisation
├── services/
│   └── api.js             # Appels API
├── App.jsx                # Composant principal
└── main.jsx               # Point d'entrée
```
