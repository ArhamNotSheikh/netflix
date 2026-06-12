import { useEffect, useState } from "react";
import { getTrending, getImageUrl } from "../api/tmdb";
import "../Css/banner.css";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getTrending()
      .then((data) => {
        const featured =
          data.results?.find((m) => m.backdrop_path) || data.results?.[0];
        setMovie(featured || null);
      })
      .catch(console.error);
  }, []);

  if (!movie) return <div className="banner banner--loading" />;

  const truncate = (str, n) =>
    str?.length > n ? str.slice(0, n - 1) + "..." : str;

  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url(${getImageUrl(movie.backdrop_path, "original")})`,
      }}
    >
      <div className="banner__fade-bottom" />
      <div className="banner__fade-left" />
      <div className="banner__content">
        <h1 className="banner__title">{movie.title || movie.name}</h1>
        <div className="banner__buttons">
          <button className="banner__btn banner__btn--play" type="button">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </button>
          <button className="banner__btn banner__btn--info" type="button">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
            </svg>
            More Info
          </button>
        </div>
        <p className="banner__description">
          {truncate(movie.overview, 180)}
        </p>
      </div>
    </header>
  );
}

export default Banner;
