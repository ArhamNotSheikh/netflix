import { getImageUrl } from "../api/tmdb";
import "../Css/movieGrid.css";

function MovieGrid({ title = "Movies", movies = [] }) {
  return (
    <section className="movie-grid">
      <h2 className="movie-grid__title">{title}</h2>
      <div className="movie-grid__container">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <div className="movie-card__poster">
              <img
                src={getImageUrl(movie.poster_path, "w500")}
                alt={movie.title || movie.name}
                loading="lazy"
              />
              <div className="movie-card__overlay">
                <button type="button" className="movie-card__play" aria-label="Play">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="movie-card__info">
              <h3 className="movie-card__name">{movie.title || movie.name}</h3>
              <p className="movie-card__rating">★ {movie.vote_average?.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MovieGrid;
