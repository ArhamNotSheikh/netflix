const API_KEY = import.meta.env.VITE_TMDB_API_KEY?.trim();
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

export const getImageUrl = (path, size = "w500") => {
  if (!path) return "";
  return `${IMAGE_BASE}/${size}${path}`;
};

async function fetchFromTMDB(endpoint) {
  if (!API_KEY || API_KEY === "your_tmdb_api_key_here") {
    throw new Error(
      "Add your TMDB API key to .env as VITE_TMDB_API_KEY and restart the dev server."
    );
  }

  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`TMDB request failed (${res.status}). Check your API key.`);
  }
  return res.json();
}

export const getPopular = () => fetchFromTMDB("/movie/popular");
export const getTopRated = () => fetchFromTMDB("/movie/top_rated");
export const getNowPlaying = () => fetchFromTMDB("/movie/now_playing");
export const getTrending = () => fetchFromTMDB("/trending/movie/week");

export const searchMovies = (query) =>
  fetchFromTMDB(`/search/movie?query=${encodeURIComponent(query)}`);
