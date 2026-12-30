const API_KEY = "d3d3121bca48325d9914a23bfad9650b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const FALLBACK_POSTER = "https://via.placeholder.com/500x750?text=No+Image";

const moviesGrid = document.getElementById("movies-grid");

const getGenreText = (genreIds = [], genresList = []) => {
  const genreNames = genreIds
    .map((id) => {
      const foundGenre = genresList.find((genre) => genre.id === id);
      return foundGenre ? foundGenre.name : null;
    })
    .filter((name) => name !== null);

  return genreNames.length > 0 ? genreNames.join(" / ") : "Unknown";
};

const prepareMovieCardData = (movie, genresList) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : FALLBACK_POSTER;

  const rating =
    typeof movie.vote_average === "number"
      ? movie.vote_average.toFixed(1)
      : "N/A";

  return {
    id: movie.id,
    title: movie.title || "Untitled",
    posterUrl: posterUrl,
    genresText: getGenreText(movie.genre_ids, genresList),
    rating: rating,
  };
};

const createMovieCardElement = (movieData) => {
  const card = document.createElement("article");
  card.className = "movie-card";

  // بخش پوستر
  const posterWrapper = document.createElement("div");
  posterWrapper.className = "movie-card__poster";

  const img = document.createElement("img");
  img.src = movieData.posterUrl;
  img.alt = movieData.title;
  img.loading = "lazy";
  posterWrapper.appendChild(img);

  // بخش اطلاعات
  const info = document.createElement("div");
  info.className = "movie-card__info";

  const title = document.createElement("h2");
  title.className = "movie-card__title";
  title.textContent = movieData.title;

  const genres = document.createElement("p");
  genres.className = "movie-card__genres";
  genres.textContent = movieData.genresText;

  const footer = document.createElement("div");
  footer.className = "movie-card__footer";

  const ratingBox = document.createElement("div");
  ratingBox.className = "movie-card__rating";

  const starIcon = document.createElement("i");
  starIcon.className = "fa-solid fa-star";

  const ratingValue = document.createElement("span");
  ratingValue.textContent = movieData.rating;

  ratingBox.append(starIcon, ratingValue);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "movie-card__button";
  button.textContent = "View Info";

  footer.append(ratingBox, button);
  info.append(title, genres, footer);
  card.append(posterWrapper, info);

  return card;
};

const renderMovies = (preparedMovies) => {
  moviesGrid.innerHTML = "";

  preparedMovies.forEach((movieData) => {
    const cardElement = createMovieCardElement(movieData);
    moviesGrid.appendChild(cardElement);
  });
};

async function loadPopularMovies() {
  try {
    const moviesRes = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
    );
    const moviesData = await moviesRes.json();

    const genresRes = await fetch(
      `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
    );
    const genresData = await genresRes.json();

    const preparedMovies = moviesData.results.map((movie) =>
      prepareMovieCardData(movie, genresData.genres)
    );

    renderMovies(preparedMovies);
  } catch (error) {
    console.error("Error loading movies:", error);
  }
}

loadPopularMovies();