import { useRef } from "react";
import { getImageUrl } from "../api/tmdb";
import "../Css/movieRow.css";

function MovieRow({ title, movies = [], isLarge = false }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const el = rowRef.current;
    if (!el) return;
    const amount = direction === "left" ? -el.clientWidth * 0.75 : el.clientWidth * 0.75;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (!movies.length) return null;

  return (
    <section className="movie-row">
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__wrapper">
        <button
          className="movie-row__arrow movie-row__arrow--left"
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        >
          ‹
        </button>
        <div className="movie-row__posters" ref={rowRef}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={`movie-row__poster ${isLarge ? "movie-row__poster--large" : ""}`}
            >
              <img
                src={getImageUrl(
                  isLarge ? movie.poster_path : movie.backdrop_path || movie.poster_path,
                  isLarge ? "w342" : "w300"
                )}
                alt={movie.title || movie.name}
                loading="lazy"
              />
              <div className="movie-row__overlay">
                <span className="movie-row__name">{movie.title || movie.name}</span>
              </div>
            </div>
          ))}
        </div>
        <button
          className="movie-row__arrow movie-row__arrow--right"
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default MovieRow;
