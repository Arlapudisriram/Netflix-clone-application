import axios from "axios";

const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (category = "popular") => {
  const response = await axios.get(`${BASE_URL}/movie/${category}`, {
    params: {
      api_key: TMDB_KEY,
      language: "en-US",
      page: 1,
    },
  });
  return response.data.results;
};
