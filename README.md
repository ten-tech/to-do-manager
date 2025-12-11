# 🧩 Code2Work - To-Do Manager

**Léger gestionnaire de tâches dans le cadre d'apprentissage du module Vite.js avec du localStorage**

Un gestionnaire de tâches simple et élégant construit avec **Vue 3 + TypeScript + Vite**, conçu pour vous aider à organiser vos projets quotidiens et d'alternance de manière efficace.
Cette application légère stocke vos tâches localement — aucune base de données requise — en utilisant le `localStorage` du navigateur.

---

## 📋 Description du Projet

Le **Code2Work To-Do Manager** permet aux utilisateurs de :

- ✅ Ajouter, mettre à jour et supprimer des tâches facilement
- 🔄 Changer le statut des tâches ('To do', 'In progress', 'Done')
- 💾 Persister les tâches même après le rechargement de la page grâce au localStorage
- 🎨 Profiter d'une interface propre et moderne stylisée avec le thème **ETNA Indigo** (indigo, blanc et noir)
- 📱 Interface responsive adaptée à tous les appareils

---

## 🛠️ Technologies Utilisées

- **Vue 3** – Framework JavaScript progressif
- **TypeScript** – JavaScript fortement typé pour une meilleure fiabilité
- **Vite** – Outil de build de nouvelle génération
- **ESLint** – Qualité et linting du code
- **Prettier** – Formatage automatique du code
- **Vitest** – Tests unitaires
- **localStorage API** – Persistance légère côté client

---

## 🚀 Installation et Configuration

### 1️⃣ Installer les dépendances

```bash
npm install
```

### 2️⃣ Démarrer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:5173/](http://localhost:5173/)

### 3️⃣ Build pour la production

```bash
npm run build
```

### 4️⃣ Prévisualiser le build de production

```bash
npm run preview
```

### 5️⃣ Lancer les tests

```bash
npm run test
```

---

## 📦 Structure du Projet

```
src/
├── components/
│   ├── Header.vue          # En-tête de l'application
│   ├── Footer.vue          # Pied de page
│   ├── TaskForm.vue        # Formulaire d'ajout de tâches
│   ├── TaskList.vue        # Liste des tâches
│   └── TaskItem.vue        # Composant individuel de tâche
├── composables/
│   └── useTasks.ts         # Logique de gestion des tâches
├── assets/
│   └── styles.css          # Styles globaux
├── App.vue                 # Composant racine
└── main.ts                 # Point d'entrée de l'application
```

---

## 🎯 Fonctionnalités Principales

### Gestion des Tâches
- **Ajout de tâches** : Formulaire simple avec validation
- **Mise à jour du statut** : Trois états possibles (To do, In progress, Done)
- **Suppression de tâches** : Bouton de suppression pour chaque tâche

### Persistance des Données
- Utilisation du **localStorage** pour sauvegarder automatiquement les tâches
- Les données persistent même après fermeture du navigateur
- Sauvegarde automatique à chaque modification

### Interface Utilisateur
- Design moderne et épuré
- Thème ETNA Indigo
- Interface responsive
- Feedback visuel pour les actions utilisateur

---

## 🌐 Déploiement

L'application est déployée sur **Vercel** :

🔗 [Voir l'application en ligne](https://to-do-manager-nk2385qet-tenenans-projects.vercel.app)

Pour déployer votre propre version :

```bash
npm install -g vercel
npx vercel --prod
```

---

## 👨‍💻 Auteur

Développé par **Coulib_b** dans le cadre du projet Vue.js de l'ETNA.

**Objectif pédagogique** : Apprentissage de Vite.js, Vue 3, TypeScript et gestion du localStorage.

---

## 📝 Apprentissages Clés

Ce projet a permis de maîtriser :

- ⚡ **Vite.js** : Configuration et optimisation d'un projet moderne
- 🎭 **Vue 3 Composition API** : Utilisation des composables et de la réactivité
- 📘 **TypeScript** : Typage fort pour une meilleure maintenabilité
- 💾 **localStorage** : Persistance des données côté client
- 🧩 **Architecture composants** : Découpage et réutilisabilité
- 🎨 **CSS moderne** : Flexbox, Grid et design responsive

---

## 📄 Licence

Ce projet est open source et disponible pour un usage éducatif.
