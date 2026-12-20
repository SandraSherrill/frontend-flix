const API_KEY = 'd63e96a6';
const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const moviesGrid = document.querySelector('#moviesGrid');
const resultsInfo = document.querySelector('#resultsInfo');
const sortSelect = document.querySelector('#sortSelect');
const moviesWrapper = document.querySelector('.movies');



let currentMovies = [];


// movies wrapper loading spinner
const loadingSpinner = document.createElement('div');
loadingSpinner.classList.add('movies__loading--spinner');



// show movies wrapper when search form is submitted
async function loadMovies() {
  moviesWrapper.classList.add('is-loading');

  await fetchMovies(searchInput.value.trim());

  moviesWrapper.classList.remove('is-loading');
}

// event listener for search form submission

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  fetchMovies(searchTerm);
});

// fetch movies from OMDB API

async function fetchMovies(searchTerm) {
  const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
  const data = await response.json();

  if (data.Response === 'True') {
    currentMovies = data.Search;
    resultsInfo.textContent = `Found ${data.totalResults} results for "${searchTerm}"`;
    sortSelect.value = 'default';
    displayMovies(currentMovies);
  }
  else {
    resultsInfo.textContent = `Showing "${searchTerm}"`;
    moviesGrid.innerHTML = '<p>No movies found.</p>';
    currentMovies = [];
  }
}

// display movies in the grid


function displayMovies(movies) {
  const moviesResults = movies.map((movie) => {
    const poster = movie.Poster !== 'N/A' ? movie.Poster : '';

    return `
      <div class="movie-card">
        ${poster ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">` : ''}
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>
    `;
  });

  // sort Movies
  sortSelect.addEventListener('change', (event) => {
    sortMovies(event.target.value);
  });

  function sortMovies (sortType) {
    let sortedMovies = [... currentMovies]

    if (sortType === "a-z") {
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortType === "z-a") {
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortType === "newest") {
      sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
    } else if (sortType === "oldest") {
      sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
    }
    displayMovies(sortedMovies);
  };

  moviesGrid.innerHTML = moviesResults.join('');
}

