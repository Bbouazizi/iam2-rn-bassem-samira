# Dirassa — devoirs, examens et révisions

## Description
Dirassa permet à un étudiant de suivre ses devoirs et examens, même sans réseau à la faculté, et d'être rappelé la veille de chaque échéance. Avec un compte, il crée des groupes de révision par matière et consulte les jours fériés tunisiens pour planifier ses révisions.

## Architecture
```mermaid
flowchart TD
  S[Écrans src/app] --> H[Hooks src/features]
  H --> R[Dépôts src/db]
  H --> L[Services src/lib]
  R --> SQL[(SQLite)]
  L --> REST[API REST Nager.Date]
  L --> N[Notifications locales]
  L --> FB[Firebase Auth]
  L --> FS[(Firestore)]
```

| Couche | Dossier | Rôle |
|---|---|---|
| Écrans | `src/app` | Routes Expo Router, n'importent que depuis `src/features` et `src/components` |
| Hooks | `src/features` | État des écrans et interfaces des dépôts (`TaskRepository`) |
| Dépôts | `src/db` | Migrations et implémentations SQLite / mémoire |
| Services | `src/lib` | Client REST (TanStack Query), Firebase, notifications |
| Composants | `src/components` | Composants d'interface réutilisables |

## Captures
![Écran principal](docs/slice.png)

## Règles de sécurité
Règles Firestore dans [firestore.rules](firestore.rules), expliquées dans [DATA-MODEL.md](DATA-MODEL.md) : seuls les membres d'un groupe `studyGroups` le lisent (`request.auth.uid in memberIds`), chacun peut seulement ajouter ou retirer son propre `uid`, et seul le créateur supprime le groupe.

## Version
- Expo SDK 57 (`expo` 57.0.34), React Native 0.86.3, expo-sqlite 57.0.7, firebase 13.5.1, TanStack Query 5.109.0, expo-notifications 57.0.26.

Sortie de `npx expo-doctor@latest` :
```
Running 21 checks on your project...
21/21 checks passed. No issues detected!
```

## Lancer le projet
```bash
npm install
npx expo start
```
Copier `.env.example` en `.env` et renseigner la configuration Firebase (le fichier `.env` n'est pas commité). Dans la console Firebase, activer la connexion par email / mot de passe, créer la base Firestore et publier `firestore.rules`. Sans `.env`, les échéances, les rappels et le calendrier fonctionnent ; seuls les groupes sont indisponibles.

## Limite connue
Nager.Date ne fournit que les jours fériés à date fixe : les fêtes religieuses (Aïd, Mouled) n'apparaissent pas dans le calendrier.
