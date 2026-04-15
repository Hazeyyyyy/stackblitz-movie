const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let movies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', rating: 9 },
  { id: 2, title: 'Titanic', genre: 'Romance', rating: 8 },
  { id: 3, title: 'Avengers', genre: 'Action', rating: 9 },
];

app.get('/', (req, res) => {
  res.send('Movie API Running 🎬');
});

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find((m) => m.id == req.params.id);
  if (!movie) return res.status(404).json({ message: 'Not found' });
  res.json(movie);
});

app.post('/api/movies', (req, res) => {
  const movie = {
    id: movies.length + 1,
    title: req.body.title,
    genre: req.body.genre,
    rating: req.body.rating,
  };

  movies.push(movie);
  res.status(201).json(movie);
});

app.put('/api/movies/:id', (req, res) => {
  const index = movies.findIndex((m) => m.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: 'Not found' });

  movies[index] = { ...movies[index], ...req.body };
  res.json(movies[index]);
});

app.delete('/api/movies/:id', (req, res) => {
  const movieId = req.params.id;
  const movieIndex = movies.findIndex((m) => m.id == movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  movies.splice(movieIndex, 1);

  res.json({ message: 'Movie deleted successfully' });
});

app.get('/api/search', (req, res) => {
  const q = req.query.title || '';
  const result = movies.filter((m) =>
    m.title.toLowerCase().includes(q.toLowerCase())
  );
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
