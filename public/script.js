function loadMovies() {
  fetch('/api/movies')
    .then((response) => response.json())
    .then((movies) => {
      const outputDiv = document.getElementById('output');
      outputDiv.innerHTML = '';

      movies.forEach((movie) => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie');
        movieElement.innerHTML = `
          <h3>${movie.title}</h3>
          <p>Genre: ${movie.genre}</p>
          <p>Rating: ${movie.rating}</p>
          <button class="delete-btn" onclick="deleteMovie(${movie.id})">Delete</button>
        `;
        outputDiv.appendChild(movieElement);
      });
    })
    .catch((error) => {
      console.error('Error loading movies:', error);
    });
}

function searchMovie() {
  const searchQuery = document.getElementById('searchInput').value.trim();

  if (!searchQuery) {
    alert('Please enter a movie title to search');
    return;
  }

  fetch(`/api/search?title=${searchQuery}`)
    .then((response) => response.json())
    .then((movies) => {
      const outputDiv = document.getElementById('output');
      outputDiv.innerHTML = '';

      if (movies.length === 0) {
        outputDiv.innerHTML = `<p>No movies found with the title "${searchQuery}"</p>`;
        return;
      }

      movies.forEach((movie) => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie');
        movieElement.innerHTML = `
          <h3>${movie.title}</h3>
          <p>Genre: ${movie.genre}</p>
          <p>Rating: ${movie.rating}</p>
          <button class="delete-btn" onclick="deleteMovie(${movie.id})">Delete</button>
        `;
        outputDiv.appendChild(movieElement);
      });
    })
    .catch((error) => {
      console.error('Error searching for movies:', error);
    });
}

function addMovie() {
  const title = document.getElementById('title').value;
  const genre = document.getElementById('genre').value;
  const rating = document.getElementById('rating').value;

  if (!title || !genre || !rating) {
    alert('Please fill in all fields');
    return;
  }

  const movie = {
    title: title,
    genre: genre,
    rating: parseFloat(rating),
  };

  fetch('/api/movies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(movie),
  })
    .then((response) => response.json())
    .then((newMovie) => {
      alert('Movie added successfully!');
      loadMovies();
    })
    .catch((error) => {
      console.error('Error adding movie:', error);
    });
}

function deleteMovie(id) {
  fetch(`/api/movies/${id}`, {
    method: 'DELETE',
  })
    .then((response) => response.json())
    .then((data) => {
      alert('Movie deleted successfully!');
      loadMovies();
    })
    .catch((error) => {
      console.error('Error deleting movie:', error);
    });
}
