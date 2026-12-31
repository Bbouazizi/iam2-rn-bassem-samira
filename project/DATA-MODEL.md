# Modèle de données

## SQLite (version 2)
Table tasks : id, title, subject, kind (devoir | examen), status (todo | done), created_at, due_at.

- Version 1 : création de la table `tasks`.
- Version 2 : ajout de la colonne `due_at` (date limite, INTEGER en millisecondes, vide si aucune date). Elle sert à trier les échéances et à programmer le rappel de la veille.

## Firestore
Collection studyGroups : name, subject, ownerId, memberIds, createdAt (serverTimestamp).

- `name` : nom du groupe (ex. « Révision React Native »).
- `subject` : matière concernée.
- `ownerId` : `uid` Firebase Auth du créateur du groupe.
- `memberIds` : tableau des `uid` des membres (le créateur inclus).

Sous-collection studyGroups/{groupId}/exams : title, dueAt (millisecondes), createdBy (`uid`), createdAt (serverTimestamp).

L'identifiant du groupe sert de code d'invitation.

## Règles de sécurité
Les règles sont dans [firestore.rules](firestore.rules) (`rules_version = '2'`, `request.auth` obligatoire partout).

| Action | Qui |
|---|---|
| Lire un groupe et ses examens | Les membres |
| Créer un groupe | Un utilisateur connecté, qui en devient le créateur et le seul membre |
| Rejoindre | Un utilisateur connecté qui a le code, en ajoutant seulement son propre `uid` |
| Quitter | Un membre, en retirant seulement son propre `uid` |
| Supprimer un groupe | Son créateur |
| Partager un examen | Un membre |
| Supprimer un examen | Son auteur ou le créateur du groupe |
