# Projet - Dirassa : organiser ses devoirs, examens et révisions

Statut : à valider

## Idée en une phrase
Dirassa aide un étudiant à suivre ses devoirs et examens, à être rappelé avant chaque échéance et à réviser en groupe avec ses camarades.

## Utilisateur cible et problème
Étudiants (licence, master) : les dates de devoirs et d'examens sont dispersées entre plateformes, groupes de messagerie et papier ; ils oublient des échéances, découvrent trop tard qu'un jour férié décale un examen et s'organisent mal pour réviser à plusieurs. Ils doivent aussi consulter leurs échéances à la faculté, où le réseau est souvent absent.

## Écrans (3 à 6)
| Écran | Rôle | Source de données |
|---|---|---|
| Connexion / Inscription | Créer un compte et se connecter pour rejoindre ses groupes de révision | Firebase Auth |
| Mes échéances | Ajouter, cocher et supprimer ses devoirs et examens, utilisable hors ligne | SQLite |
| Détail d'une échéance | Matière, type, date limite, alerte si c'est un jour férié et rappel la veille | SQLite + REST + notification locale |
| Groupes de révision | Créer un groupe par matière ou en rejoindre un avec son code | Firestore |
| Détail d'un groupe | Partager des dates d'examen et les copier dans ses échéances | Firestore + SQLite |
| Calendrier | Jours fériés tunisiens de l'année pour planifier ses révisions | REST (Nager.Date) via TanStack Query |

## Exigences obligatoires
| Exigence | Réalisation prévue |
|---|---|
| Authentification Firebase | Écran de connexion email / mot de passe ; un compte est nécessaire pour créer ou rejoindre un groupe de révision |
| Collection Firestore et règles | Collection `studyGroups` (name, subject, ownerId, memberIds, createdAt) : sous-collection `exams` : seuls les membres lisent le groupe et ses examens, chacun peut rejoindre ou quitter un groupe, seul le créateur le supprime |
| API REST avec TanStack Query | Nager.Date : `GET /api/v3/PublicHolidays/{année}/TN`, mis en cache par TanStack Query |
| Table SQLite et migration | Table `tasks` (id, title, subject, kind, status, created_at) ; version 2 : colonne `due_at` (date limite) pour trier et programmer les rappels |
| Redémarrage hors ligne d'un écran | « Mes échéances » s'ouvre et se modifie sans réseau à la faculté, et garde les données après fermeture de l'application |
| Notification locale planifiée | Rappel « Examen demain : nom de la matière » programmé la veille de la date limite à 18 h (expo-notifications) |
