# 🗂️ Plateforme de Gestion des Projets

Application web complète (Frontend + Backend + Base de données) permettant aux entreprises de planifier, exécuter et suivre leurs projets de manière collaborative : gestion des tâches, des équipes, du temps, des rapports, messagerie interne et notifications.

Réalisé par **@Dataedu0tech**
📧 robertmbogni@dataedu.tech · 💼 [LinkedIn](https://www.linkedin.com/in/robert-mbogni-b935a6385/) · 📘 [Facebook](https://www.facebook.com/robert.mbogni) · 💬 WhatsApp +237 659 147 599

---

## 1. Stack technique

| Couche        | Technologie                                        |
|---------------|-----------------------------------------------------|
| Frontend      | React 18 (Vite) + CSS pur (variables CSS, responsive)|
| Backend       | Node.js + Express + Sequelize (ORM)                 |
| Base de données | MySQL (compatible Laragon / MariaDB)              |
| Temps réel    | Socket.IO (messagerie & notifications)               |
| Authentification | JWT (JSON Web Token) + bcrypt                    |
| Upload de fichiers | Multer (stockage local `/backend/uploads`)      |

> ℹ️ Le cahier des charges proposait React/Angular, Node/Django et MySQL/PostgreSQL. Nous avons retenu **React + Node.js + MySQL** : un stack 100% JavaScript, sans PHP, parfaitement compatible avec **Laragon** en local (Laragon embarque MySQL et Node.js).

---

## 2. Arborescence du projet

```
Gestion_Projets/
├── frontend/                 # Application React (Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/       # Navbar, Sidebar, Footer, KanbanBoard, Chat, ...
│   │   ├── pages/             # Login, Dashboard, Projects, Tasks, ...
│   │   ├── services/          # Appels API (axios)
│   │   ├── context/            # AuthContext (JWT, utilisateur connecté)
│   │   ├── router/              # Déclaration des routes
│   │   └── styles/               # variables.css, global.css, responsive.css...
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # API Node.js / Express
│   ├── controllers/           # Logique métier
│   ├── models/                  # Modèles Sequelize (27 entités)
│   ├── routes/                    # Routes REST /api/...
│   ├── middleware/                 # Auth JWT, rôles, upload, erreurs
│   ├── validators/                  # Règles de validation express-validator
│   ├── config/                        # Connexion MySQL (Sequelize)
│   ├── uploads/                        # Fichiers uploadés (pièces jointes, photos)
│   ├── server.js
│   └── package.json
│
├── database/
│   ├── schema.sql             # Script SQL complet (28 tables)
│   ├── seed.sql                # Données de démonstration
│   ├── migrations/
│   └── backups/
│
└── documentation/             # Cahier des charges, MCD/MLD/MPD, UML
```

---

## 3. Prérequis

- **Laragon** (avec MySQL activé) — [laragon.org](https://laragon.org/)
- **Node.js 18+** et **npm** (Laragon peut aussi installer Node.js via son menu "Outils rapides > Node.js")
- Un éditeur de code (VS Code recommandé)

Vous n'avez **pas besoin de PHP** : Laragon est utilisé uniquement pour son serveur **MySQL** (via HeidiSQL / phpMyAdmin intégré) et éventuellement son terminal.

---

## 4. Installation en local (Windows + Laragon)

### Étape 1 — Démarrer MySQL avec Laragon
1. Ouvrez **Laragon**.
2. Cliquez sur **Démarrer** (Start) pour lancer Apache/MySQL — seul **MySQL** est nécessaire ici.
3. Cliquez sur **Base de données** (Database) pour ouvrir HeidiSQL, ou utilisez `phpMyAdmin` si activé.

### Étape 2 — Créer la base de données
Dans HeidiSQL (ou tout client MySQL), exécutez le script fourni :

```bash
# Depuis un terminal (cmd, PowerShell ou le terminal intégré de Laragon)
cd chemin/vers/Gestion_Projets/database
mysql -u root -p < schema.sql
mysql -u root -p < seed.sql   # optionnel : données de démonstration
```

> Par défaut, Laragon utilise l'utilisateur `root` sans mot de passe. Adaptez `DB_USER` / `DB_PASSWORD` dans le fichier `.env` du backend si vous avez changé cette configuration.

### Étape 3 — Configurer et lancer le Backend

```bash
cd Gestion_Projets/backend
copy .env.example .env        # Windows (ou "cp .env.example .env" sous Git Bash)
npm install
npm run dev                   # démarre le serveur avec nodemon sur http://localhost:5000
```

Vérifiez que l'API répond : ouvrez `http://localhost:5000/api/health` dans votre navigateur.

### Étape 4 — Configurer et lancer le Frontend

```bash
cd Gestion_Projets/frontend
copy .env.example .env
npm install
npm run dev                   # démarre Vite sur http://localhost:5173
```

Ouvrez ensuite **http://localhost:5173** dans votre navigateur (ou sur votre téléphone connecté au même réseau Wi-Fi via l'IP locale de votre PC, ex : `http://192.168.1.10:5173`).

### Comptes de démonstration (si vous avez exécuté `seed.sql`)

| Rôle              | Email                          | Mot de passe |
|-------------------|----------------------------------|--------------|
| Super Administrateur | superadmin@dataedu.tech       | Passer123!   |
| Administrateur Entreprise | robertmbogni@dataedu.tech | Passer123!   |
| Chef de Projet     | alice.fotso@dataedu.tech        | Passer123!   |
| Membre             | junior.nguemo@dataedu.tech      | Passer123!   |
| Client             | client.demo@dataedu.tech        | Passer123!   |

---

## 5. Déploiement en ligne (hébergement)

L'application étant séparée en deux services indépendants (API + Frontend statique), plusieurs combinaisons d'hébergeurs gratuits/payants sont possibles.

### Option recommandée (gratuite pour démarrer)
| Composant  | Hébergeur suggéré                          |
|------------|---------------------------------------------|
| Base de données MySQL | Railway, Clever Cloud, ou PlanetScale (MySQL managé) |
| Backend (Node.js/Express) | Render, Railway, ou Fly.io           |
| Frontend (React/Vite)     | Vercel ou Netlify                     |

### A. Déployer la base de données
1. Créez une base MySQL managée (Railway/Clever Cloud/PlanetScale).
2. Récupérez les identifiants de connexion (host, port, utilisateur, mot de passe, nom de la base).
3. Importez `database/schema.sql` (et éventuellement `seed.sql`) via l'outil fourni par l'hébergeur ou avec :
   ```bash
   mysql -h <host> -P <port> -u <user> -p <database> < schema.sql
   ```

### B. Déployer le Backend (ex. Render)
1. Poussez le dossier `backend/` dans un dépôt Git (GitHub/GitLab).
2. Sur Render : **New > Web Service**, connectez le dépôt.
3. Renseignez :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
4. Ajoutez les variables d'environnement (identiques à `.env`, mais avec les identifiants de la base en ligne) :
   `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `CLIENT_URL` (URL du frontend déployé), `PORT`.
5. Déployez. Notez l'URL générée (ex : `https://gestion-projets-api.onrender.com`).

### C. Déployer le Frontend (ex. Vercel)
1. Poussez le dossier `frontend/` dans un dépôt Git.
2. Sur Vercel : **Add New Project**, importez le dépôt, Framework = **Vite**.
3. Ajoutez les variables d'environnement :
   - `VITE_API_URL = https://gestion-projets-api.onrender.com/api`
   - `VITE_SOCKET_URL = https://gestion-projets-api.onrender.com`
4. Déployez. Votre application est accessible sur l'URL Vercel générée (ex : `https://gestion-projets.vercel.app`), fonctionnelle sur PC et mobile.

### D. Nom de domaine personnalisé (optionnel)
Ajoutez un domaine personnalisé dans les réglages de Vercel/Render puis mettez à jour vos enregistrements DNS (CNAME) chez votre registrar.

---

## 6. Fonctionnalités livrées

- 🔐 Authentification JWT (inscription, connexion, profil, changement de mot de passe)
- 🏢 Gestion multi-entreprises avec rôles : Super Admin, Admin Entreprise, Chef de Projet, Membre, Client
- 👥 Gestion des équipes et affectation des membres
- 📁 CRUD complet des projets (créer, modifier, archiver, cloner, ajouter des membres)
- ✅ Gestion des tâches et sous-tâches, priorités, échéances, temps estimé/réel
- 🗂️ Tableau **Kanban** avec glisser-déposer pour changer le statut des tâches
- 💬 Commentaires sur les tâches + pièces jointes (upload de fichiers)
- 🕒 Déclaration du temps de travail par tâche
- 🔔 Notifications automatiques (affectations, commentaires, échéances)
- 💬 Messagerie instantanée (conversations privées/groupe) via Socket.IO
- 📈 Génération de rapports (journalier, hebdomadaire, mensuel, budgétaire)
- 📅 Vue calendrier mensuelle des échéances
- 💳 Abonnements & paiements (structure prête pour Stripe/CinetPay/Mobile Money)
- 📱 Interface **100% responsive** (PC, tablette, mobile) avec CSS pur (pas de framework CSS lourd)

---

## 7. Base de données

Le schéma complet (`database/schema.sql`) contient **28 tables** couvrant l'intégralité du cahier des charges :
entreprises, abonnements, paiements, utilisateurs, équipes, projets, tâches (avec sous-tâches et dépendances),
commentaires, pièces jointes, temps de travail, rapports, tableaux de bord personnalisés, notifications,
conversations/messages, intégrations tierces, gestion documentaire, calendriers, journaux d'activité/audit et paramètres système.

Toutes les relations (clés étrangères, cardinalités 1-N et N-N) respectent le MCD/MLD/MPD fournis dans le cahier des charges.

---

## 8. Notes de sécurité pour la production

- Changez impérativement `JWT_SECRET` avant toute mise en production.
- Utilisez HTTPS (automatique sur Vercel/Render).
- Configurez `CLIENT_URL` côté backend pour restreindre le CORS à votre domaine réel.
- Sauvegardez régulièrement la base de données (`database/backups/`).
- Le paiement est actuellement simulé (`statut: 'valide'` automatique) : branchez un vrai prestataire (Stripe, CinetPay, Orange Money, MTN Mobile Money...) avant la mise en ligne commerciale.

---

## 9. Support

Pour toute question sur ce projet : **robertmbogni@dataedu.tech**
