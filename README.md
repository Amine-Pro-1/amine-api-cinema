# API Cinéma

API REST en Node.js et Express qui expose des films et des réalisateurs. Travail pratique de deuxième année de BTS SIO (novembre 2026).

## Routes

| Méthode | Route | Résultat |
| --- | --- | --- |
| GET | `/api/films` | Liste des films, filtres `genre`, `annee` et `dureeMax` |
| GET | `/api/films/:id` | Détail d'un film |
| GET | `/api/films/aleatoire` | Film au hasard |
| GET | `/api/films/nombre` | Nombre de films |
| GET | `/api/films/plus-long` | Film le plus long |
| GET | `/api/realisateurs` | Liste des réalisateurs, filtre `pays` |
| GET | `/api/realisateurs/:id` | Détail d'un réalisateur |
| GET | `/api/realisateurs/:id/films` | Films d'un réalisateur |

Une valeur invalide renvoie une erreur 400, un élément introuvable une erreur 404.

## Lancement

```bash
git clone https://github.com/Amine-Pro-1/amine-api-cinema.git
cd amine-api-cinema
npm install
npm start   # http://localhost:3001
```

Les données sont écrites dans le code : aucune base de données ni mot de passe n'est nécessaire.

Exemple : http://localhost:3001/api/films?genre=animation
