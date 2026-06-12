import { useEffect, useState } from "react";
import Banner from "../Components/Banner";
import MovieGrid from "../Components/MovieGrid";
import Footer from "../Components/Footer";
import {
  getPopular,
  getTopRated,
  getNowPlaying,
  searchMovies,
} from "../api/tmdb";
import "../Css/home.css";

const tabs = [
  { key: "popular", label: "Popular" },
  { key: "topRated", label: "Top Rated" },
  { key: "nowPlaying", label: "Now Playing" },
];

function Home({ searchQuery = "" }) {
  const [activeTab, setActiveTab] = useState("popular");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [gridTitle, setGridTitle] = useState("Popular");

  const isSearching = searchQuery.length > 0;

  useEffect(() => {
    const fetchMap = {
      popular: getPopular,
      topRated: getTopRated,
      nowPlaying: getNowPlaying,
    };

    if (isSearching) {
      const timer = setTimeout(() => {
        setLoading(true);
        setError("");

        searchMovies(searchQuery)
          .then((data) => {
            setMovies(data.results || []);
            setGridTitle(`Results for "${searchQuery}"`);
          })
          .catch((err) => {
            setMovies([]);
            setError(err.message);
          })
          .finally(() => setLoading(false));
      }, 400);

      return () => clearTimeout(timer);
    }

    setLoading(true);
    setError("");

    fetchMap[activeTab]()
      .then((data) => {
        setMovies(data.results || []);
        setGridTitle(tabs.find((t) => t.key === activeTab)?.label || "Movies");
      })
      .catch((err) => {
        setMovies([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [activeTab, searchQuery, isSearching]);

  return (
    <div className="home">
      {!isSearching && <Banner />}

      <div className={`home__content ${isSearching ? "home__content--search" : ""}`}>
        {!isSearching && (
          <div className="home__tabs">
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className={`home__tab ${activeTab === key ? "home__tab--active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="home__loading">
            <div className="home__spinner" />
            <p>{isSearching ? "Searching..." : "Loading movies..."}</p>
          </div>
        )}

        {!loading && error && (
          <div className="home__error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <MovieGrid title={gridTitle} movies={movies} />
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="home__error home__error--muted">
            <p>
              {isSearching
                ? `No results found for "${searchQuery}".`
                : "No movies found. Check your API key and try again."}
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Home;
