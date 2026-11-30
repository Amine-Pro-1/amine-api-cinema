// ===== V0 - MISE EN PLACE DU PROJET =====

// on importe express pour créer le serveur
const express = require('express');
// on importe randomInt pour tirer un nombre au hasard (sert pour le film aléatoire en V4)
const { randomInt } = require('crypto');

// on crée l'application express
const app = express();

// port d'écoute du serveur de client à serveur
const port = 3001;

// route d'accueil : renvoie un message au client
app.get('/', (req, res) => {
    res.send('Hello, Express');
});

// démarrer le serveur sur le port 3001
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});


// ===== V4 - STATISTIQUES ET FILM AU HASARD =====
// (ces routes sont placées AVANT /api/films/:id sinon express croit que
//  "aleatoire", "nombre" ou "plus-long" est un id)

// renvoie un film au hasard
app.get('/api/films/aleatoire', (req, res) => {
    // tire un numéro entre 0 et le nombre de films - 1
    const index = randomInt(films.length);
    // renvoie le film qui est à cette position dans le tableau
    res.json(films[index]);
});

// renvoie le nombre total de films
app.get('/api/films/nombre', (req, res) => {
    // films.length = combien il y a de films dans le tableau
    res.json({ total: films.length });
});

// renvoie le film qui dure le plus longtemps
app.get('/api/films/plus-long', (req, res) => {
    // on part du premier film et on garde à chaque fois le plus long des deux
    const filmPlusLong = films.reduce((acc, film) => {
        return (film.duree > acc.duree) ? film : acc;
    }, films[0]);

    res.json(filmPlusLong);
});


// ===== V5 - LES RÉALISATEURS (+ BONUS pays) =====

// renvoie la liste des réalisateurs
// BONUS : si on met ?pays=japon, renvoie seulement les réalisateurs de ce pays
app.get('/api/realisateurs', (req, res) => {
    // on récupère le paramètre pays dans l'URL (après le ?)
    const { pays } = req.query;
    // si un pays est donné, on garde seulement les réalisateurs de ce pays
    if (pays) {
        return res.json(realisateurs.filter(r => r.pays === pays));
    }
    // sinon on renvoie tous les réalisateurs
    res.json(realisateurs);
});

// renvoie un réalisateur par son id
app.get('/api/realisateurs/:id', (req, res) => {
    // on transforme l'id de l'URL (texte) en nombre
    const id = Number(req.params.id);
    // si l'id n'est pas un nombre (ex : /nolan) -> erreur 400
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" });
    }
    // on cherche le réalisateur qui a cet id
    const realisateur = realisateurs.find(r => r.id === id);
    // si on ne le trouve pas (ex : /9) -> erreur 404
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' });
    }
    // sinon on renvoie le réalisateur trouvé
    res.json(realisateur);
});

// renvoie les films d'un réalisateur
app.get('/api/realisateurs/:id/films', (req, res) => {
    // on transforme l'id de l'URL en nombre
    const id = Number(req.params.id);
    // si l'id n'est pas un nombre -> erreur 400
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" });
    }
    // on vérifie d'abord que le réalisateur existe
    const realisateur = realisateurs.find(r => r.id === id);
    // s'il n'existe pas -> erreur 404
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' });
    }
    // on garde seulement les films dont le realisateurId correspond
    const filmsDuRealisateur = films.filter(f => f.realisateurId === id);
    res.json(filmsDuRealisateur);
});


// ===== V2 - DÉTAIL D'UN FILM =====

// renvoie un film par son id
app.get('/api/films/:id', (req, res) => {
    // on transforme l'id de l'URL en nombre
    const id = Number(req.params.id);
    // si l'id n'est pas un nombre -> erreur 400
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide not a number' });
    }
    // on cherche le film qui a cet id
    const film = films.find(f => f.id === id);
    // si on ne le trouve pas -> erreur 404
    if (!film) {
        return res.status(404).json({ message: 'Film non trouvé' });
    }
    // sinon on renvoie le film trouvé
    res.json(film);
});


// ===== V1 - LISTE DES FILMS + V3 - FILTRES (genre, annee) + BONUS (dureeMax) =====

// renvoie la liste des films, avec des filtres facultatifs dans l'URL
// ex : /api/films?genre=animation&annee=2001&dureeMax=120
app.get('/api/films', (req, res) => {
    // on récupère les paramètres de l'URL (après le ?)
    const { genre, annee, dureeMax } = req.query;
    // au départ on prend tous les films
    let resultat = films;

    // V3 : si un genre est donné, on garde seulement les films de ce genre
    if (genre) {
        resultat = resultat.filter(f => f.genre === genre);
    }

    // V3 : si une année est donnée
    if (annee) {
        // on transforme l'année en nombre
        const anneeNum = Number(annee);
        // si ce n'est pas un nombre (ex : deux-mille) -> erreur 400
        if (Number.isNaN(anneeNum)) {
            return res.status(400).json({ message: "L'année doit être un nombre" });
        }
        // on garde seulement les films de cette année
        resultat = resultat.filter(f => f.annee === anneeNum);
    }

    // BONUS : si une durée max est donnée
    if (dureeMax) {
        // on transforme la durée en nombre
        const dureeMaxNum = Number(dureeMax);
        // si ce n'est pas un nombre (ex : long) -> erreur 400
        if (Number.isNaN(dureeMaxNum)) {
            return res.status(400).json({ message: "La durée doit être un nombre" });
        }
        // on garde seulement les films qui durent moins ou autant que dureeMax
        resultat = resultat.filter(f => f.duree <= dureeMaxNum);
    }

    // V1 : sans paramètre, resultat contient toujours tous les films
    res.json(resultat);
});


// ===== DONNÉES =====

// liste des réalisateurs
const realisateurs = [
    { id: 1, nom: 'Christopher Nolan', pays: 'royaume-uni' },
    { id: 2, nom: 'Hayao Miyazaki', pays: 'japon' },
    { id: 3, nom: 'Jean-Pierre Jeunet', pays: 'france' },
    { id: 4, nom: 'Bong Joon-ho', pays: 'coree-du-sud' }
]

// liste des films (realisateurId = l'id du réalisateur dans le tableau du dessus)
const films = [
    { id: 1, titre: 'Inception', annee: 2010, genre: 'science-fiction', duree: 148, realisateurId: 1 },
    { id: 2, titre: 'Interstellar', annee: 2014, genre: 'science-fiction', duree: 169, realisateurId: 1 },
    { id: 3, titre: 'The Dark Knight', annee: 2008, genre: 'action', duree: 152, realisateurId: 1 },
    { id: 4, titre: 'Le Voyage de Chihiro', annee: 2001, genre: 'animation', duree: 125, realisateurId: 2 },
    { id: 5, titre: 'Mon voisin Totoro', annee: 1988, genre: 'animation', duree: 86, realisateurId: 2 },
    { id: 6, titre: "Le Fabuleux Destin d'Amélie Poulain", annee: 2001, genre: 'comedie', duree: 122, realisateurId: 3 },
    { id: 7, titre: 'Parasite', annee: 2019, genre: 'thriller', duree: 132, realisateurId: 4 },
    { id: 8, titre: 'Le Château ambulant', annee: 2004, genre: 'animation', duree: 119, realisateurId: 2 }
]