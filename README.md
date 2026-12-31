# Dirassa

Application mobile React Native (Expo SDK 57) qui aide les étudiants à suivre leurs devoirs et leurs examens, et à réviser en groupe.

Projet du module IAM2 – Développement multiplateforme avec React Native, réalisé par **Bassem Bouazizi** et **Samira Azri**.

## Fonctionnalités
- Ajouter, cocher et supprimer ses devoirs et examens, même hors ligne (SQLite)
- Recevoir un rappel la veille d'une échéance (notification locale)
- Consulter les jours fériés tunisiens (API Nager.Date avec TanStack Query)
- Créer un compte et se connecter (Firebase Auth)
- Créer ou rejoindre un groupe de révision et partager des dates d'examen (Firestore)

## Lancer le projet
```bash
cd project
npm install
npx expo start
```
Pour utiliser les groupes, copier `.env.example` en `.env` et renseigner la configuration Firebase.

## Documentation
- [README du projet](project/README.md) : architecture, versions et installation
- [PROJECT.md](project/PROJECT.md) : idée, écrans et exigences
- [DATA-MODEL.md](project/DATA-MODEL.md) : modèle de données et règles de sécurité
