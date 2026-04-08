# Vinted Mobile 📱

Réplique de l'application Vinted développée en React Native avec Expo.

## Aperçu

Application mobile fullstack permettant d'acheter et vendre des articles de mode.

## Fonctionnalités

- Inscription et connexion avec authentification JWT
- Affichage des articles avec photos, titres et prix
- Recherche d'articles par nom
- Filtres par prix et tri croissant/décroissant
- Page détail d'un article
- Publier une annonce avec photo
- Page profil avec ses annonces
- Déconnexion

## Stack technique

**Frontend**

- React Native
- Expo
- Expo Router
- Axios
- AsyncStorage

**Backend**

- Node.js
- Express
- MongoDB / Mongoose
- JWT
- Bcrypt

## Installation

### Frontend

```bash
cd vinted-mobile
npm install
npx expo start
```

### Backend

```bash
cd vinted-backend
npm install
node server.js
```

## Variables d'environnement

Créez un fichier `.env` dans `vinted-backend` :

```
MONGODB_URI=mongodb://localhost:27017/vinted
JWT_SECRET=votre_secret
PORT=3000
```
