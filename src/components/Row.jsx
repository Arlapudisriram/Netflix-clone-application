// import { useEffect, useState } from "react";
// import axios from "axios";
// import MovieCard from "./MovieCard";

// const baseUrl = "https://api.themoviedb.org/3";
// const imgBase = "https://image.tmdb.org/t/p/w500";

// export default function Row({ title, fetchUrl }) {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       const request = await axios.get(baseUrl + fetchUrl);
//       setMovies(request.data.results);
//     }
//     fetchData();
//   }, [fetchUrl]);

//   return (
//     <div className="ml-5">
//       <h2 className="text-lg font-semibold mb-2">{title}</h2>
//       <div className="flex overflow-x-scroll scrollbar-hide space-x-2 pb-5">
//         {movies.map((movie) => (
//           <MovieCard
//             key={movie.id}
//             img={`${imgBase}${movie.poster_path}`}
//             name={movie.title || movie.name}
//           />
//         ))}
//       </div>
//     </div>
//   );


import { useEffect, useState } from "react";
import axios from "axios";

const baseUrl = "https://api.themoviedb.org/3";
const imgBase = "https://image.tmdb.org/t/p/w500";

export default function Row({ title, fetchUrl, onMovieClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(baseUrl + fetchUrl);
      setMovies(request.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="ml-5">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <div className="flex overflow-x-scroll scrollbar-hide space-x-2 pb-5">
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`${imgBase}${movie.poster_path}`}
            alt={movie.title}
            onClick={() => onMovieClick(movie)}
            className="min-w-[150px] rounded-lg cursor-pointer transform hover:scale-110 transition"
          />
        ))}
      </div>
    </div>
  );
}

