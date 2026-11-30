const express = require('express');
const { randomInt } = require('crypto');

const app = express();

const port = 3001;

app.get('/', (req, res) => {
    res.send('Hello, Express');
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});

app.get('/api/films/aleatoire', (req, res) => {
    const index = randomInt(films.length);
    res.json(films[index]); 
});

app.get('/api/films/nombre', (req, res) => {
    res.json({ total: films.length });
});

app.get('/api/films/plus-long', (req, res) => {
    const filmPlusLong = films.reduce((acc, film) => {
        return (film.duree > acc.duree) ? film : acc;
    }, films[0]);

    res.json(filmPlusLong);
});

app.get('/api/realisateurs', (req, res) => {
    res.json(realisateurs);
});

app.get('/api/realisateurs/:id', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" });
    }
    const realisateur = realisateurs.find(r => r.id === id);
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' });
    }
    res.json(realisateur);
});

app.get('/api/realisateurs/:id/films', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "L'identifiant doit être un nombre" });
    }
    const realisateur = realisateurs.find(r => r.id === id);
    if (!realisateur) {
        return res.status(404).json({ message: 'Réalisateur introuvable' });
    }
    const filmsDuRealisateur = films.filter(f => f.realisateurId === id);
    res.json(filmsDuRealisateur);
});

app.get('/api/films/:id', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide not a number' });
    }
    const film = films.find(f => f.id === id);
    if (!film) {
        return res.status(404).json({ message: 'Film non trouvé' });
    }
    res.json(film);
});

app.get('/api/films', (req, res) => {
    const { genre, annee } = req.query;
    let resultat = films;

    if (genre) {
        resultat = resultat.filter(f => f.genre === genre);
    }

    if (annee) {
        const anneeNum = Number(annee);
        if (Number.isNaN(anneeNum)) {
            return res.status(400).json({ message: "L'année doit être un nombre" });
        }
        resultat = resultat.filter(f => f.annee === anneeNum);
    }

    res.json(resultat);
});

const realisateurs = [
    { id: 1, nom: 'Christopher Nolan', pays: 'royaume-uni' },
    { id: 2, nom: 'Hayao Miyazaki', pays: 'japon' },
    { id: 3, nom: 'Jean-Pierre Jeunet', pays: 'france' },
    { id: 4, nom: 'Bong Joon-ho', pays: 'coree-du-sud' }
]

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