// import { useEffect, useState } from "react";
// import axios from "axios";
// import requests from "../utils/requests";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";

// export default function Home() {
//   const [movies, setMovies] = useState([]);

//   return (
//     <div className="bg-black min-h-screen text-white">
//       <Navbar />
//       <Banner fetchUrl={requests.fetchNetflixOriginals} />
//       <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
//       <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
//       <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
//       <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
//       <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
//       <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
//       <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import axios from "axios";
// import requests from "../utils/requests";
// import Navbar from "../components/Navbar";
// import Banner from "../components/Banner";
// import Row from "../components/Row";
// import MovieModal from "../components/MovieModal";

// const baseUrl = "https://api.themoviedb.org/3";
// const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";

// export default function Home() {
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [searchResults, setSearchResults] = useState([]);

//   const handleSearch = async (query) => {
//     const { data } = await axios.get(
//       `${baseUrl}/search/movie?api_key=${API_KEY}&query=${query}`
//     );
//     setSearchResults(data.results);
//   };

//   return (
//     <div className="bg-black min-h-screen text-white">
//       <Navbar onSearch={handleSearch} />

//       {searchResults.length > 0 ? (
//         <div className="p-8">
//           <h2 className="text-xl font-bold mb-4">Search Results</h2>
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
//             {searchResults.map((movie) => (
//               <img
//                 key={movie.id}
//                 src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                 alt={movie.title}
//                 onClick={() => setSelectedMovie(movie)}
//                 className="cursor-pointer rounded hover:scale-105 transition"
//               />
//             ))}
//           </div>
//         </div>
//       ) : (
//         <>
//           <Banner fetchUrl={requests.fetchNetflixOriginals} />
//           {Object.entries(requests).map(([key, url]) => (
//             <Row
//               key={key}
//               title={key.replace("fetch", "").replace(/([A-Z])/g, " $1")}
//               fetchUrl={url}
//               onMovieClick={(movie) => setSelectedMovie(movie)}
//             />
//           ))}
//         </>
//       )}

//       {selectedMovie && (
//         <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
//       )}
//     </div>
//   );
// }





// import { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import MovieModal from "../components/MovieModal";

// const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";
// const baseUrl = "https://api.themoviedb.org/3";
// const imgBase = "https://image.tmdb.org/t/p/w500";

// export default function Home() {
//   const [movies, setMovies] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchMovies();
//   }, []);

//   async function fetchMovies(query) {
//     try {
//       setLoading(true);
//       const url = query
//         ? `${baseUrl}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1&include_adult=false`
//         : `${baseUrl}/trending/movie/week?api_key=${API_KEY}&language=en-US`;
//       const { data } = await axios.get(url);
//       console.log("Fetched movies:", data.results);
//       setMovies(data.results || []);
//     } catch (err) {
//       console.error("Error fetching movies:", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleSearch = (term) => {
//     setSearch(term);
//     fetchMovies(term);
//   };

//   return (
//     <div className="bg-black min-h-screen text-white">
//       <Navbar onSearch={handleSearch} />

//       <div className="pt-20 px-5">
//         <h1 className="text-3xl font-bold mb-4">
//           {search ? `Search Results for "${search}"` : "Trending Movies"}
//         </h1>

//         {loading ? (
//           <p className="text-gray-400 text-center mt-10">Loading...</p>
//         ) : movies.length === 0 ? (
//           <p className="text-gray-400 text-center mt-10">No movies found.</p>
//         ) : (
//           <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//             {movies.map((movie) => (
//               <div
//                 key={movie.id}
//                 className="relative cursor-pointer hover:scale-105 transition-transform"
//                 onClick={() => setSelectedMovie(movie)}
//               >
//                 <img
//                   src={
//                     movie.poster_path
//                       ? `${imgBase}${movie.poster_path}`
//                       : "https://via.placeholder.com/500x750?text=No+Image"
//                   }
//                   alt={movie.title}
//                   className="rounded-lg"
//                 />
//                 <div className="absolute bottom-2 left-2 text-sm font-semibold bg-black/70 px-2 py-1 rounded">
//                   ⭐ {movie.vote_average?.toFixed(1)}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {selectedMovie && (
//         <MovieModal
//           movie={selectedMovie}
//           onClose={() => setSelectedMovie(null)}
//         />
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import axios from "axios";
import MovieModal from "../components/MovieModal";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

import { Search } from "lucide-react";

const baseUrl = "https://api.themoviedb.org/3";
const imgBase = "https://image.tmdb.org/t/p/original";
const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";

// 🎞️ Predefined Genre IDs (from TMDB)
const genres = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
];

export default function Home() {
  const [user, setUser] = useState(null);
const [showDropdown, setShowDropdown] = useState(false);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });
  return () => unsubscribe();
}, []);

  const [featured, setFeatured] = useState(null);
  const [genreMovies, setGenreMovies] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // 🔥 Fetch Featured Movie + Genre Rows
  useEffect(() => {
    fetchFeatured();
    fetchAllGenres();
  }, []);

  async function fetchFeatured() {
    const { data } = await axios.get(
      `${baseUrl}/trending/movie/week?api_key=${API_KEY}`
    );
    const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
    setFeatured(randomMovie);
  }

  async function fetchAllGenres() {
    const movieData = {};
    for (const genre of genres) {
      const { data } = await axios.get(
        `${baseUrl}/discover/movie?api_key=${API_KEY}&with_genres=${genre.id}`
      );
      movieData[genre.name] = data.results;
    }
    setGenreMovies(movieData);
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!search.trim()) return;
    const { data } = await axios.get(
      `${baseUrl}/search/movie?api_key=${API_KEY}&query=${search}`
    );
    setSearchResults(data.results);
  }

  function handleBackToHome() {
    setSearchResults([]);
    setSearch("");
  }

  const showSearch = searchResults.length > 0;

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-4 bg-gray-900 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-red-600">NETFLIX</h1>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="flex items-center bg-gray-800 rounded px-3 py-1 w-72"
        >
          <Search size={20} className="text-gray-400 mr-2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies..."
            className="bg-transparent outline-none text-sm w-full"
          />
        </form>
        {/* Right side – Profile dropdown */}
{/* Profile Avatar + Dropdown */}
<div className="relative">
  <button
    onClick={() => setShowDropdown((prev) => !prev)}
    className="focus:outline-none"
  >
    <img
      src={user?.photoURL || "https://i.ibb.co/2W82kzj/netflix-avatar.png"}
      alt="profile"
      className="w-9 h-9 rounded cursor-pointer border-2 border-gray-700 hover:border-gray-500"
    />
  </button>

  {showDropdown && (
    <div className="absolute right-0 mt-3 w-44 bg-gray-900 rounded-lg shadow-lg z-50">
      <p className="px-4 py-2 text-sm text-gray-400 border-b border-gray-700">
        {user?.displayName || "Guest User"}
      </p>
      <button
        className="block w-full text-left px-4 py-2 hover:bg-gray-800"
        onClick={() => alert('Profile feature coming soon!')}
      >
        Profile
      </button>
      <button
        className="block w-full text-left px-4 py-2 hover:bg-gray-800"
        onClick={() => alert('My List feature coming soon!')}
      >
        My List
      </button>
      <button
        onClick={async () => {
          await signOut(auth);
          window.location.href = "/"; // redirects to login page
        }}
        className="block w-full text-left px-4 py-2 hover:bg-gray-800 text-red-400"
      >
        Logout
      </button>
    </div>
  )}
</div>

      </nav>
      

      {/* 🔙 Back Button After Search */}
      {showSearch && (
        <button
          onClick={handleBackToHome}
          className="flex items-center gap-2 ml-6 mt-4 text-gray-300 hover:text-white"
        >
          <span className="text-xl">←</span> Back to Home
        </button>
      )}

      {/* 🎬 Featured Hero Section */}
      {!showSearch && featured && (
        <div
          className="relative h-[70vh] flex items-end bg-cover bg-center p-10"
          style={{
            backgroundImage: `url(${imgBase}${featured.backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
          <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl font-bold mb-4">{featured.title}</h2>
            <p className="text-gray-300 text-sm mb-4 line-clamp-3">
              {featured.overview}
            </p>
            <div className="flex gap-4">
              <button
                className="bg-white text-black px-4 py-2 rounded font-semibold hover:bg-gray-300"
                onClick={() => setSelectedMovie(featured)}
              >
                ▶ Play
              </button>
              <button
                className="bg-gray-700 px-4 py-2 rounded font-semibold hover:bg-gray-600"
                onClick={() => alert("Added to My List!")}
              >
                + My List
              </button>
            </div>
          </div>
        </div>
      )}
            
      {/* 🎞️ Movie Rows */}
      <div className="space-y-8 p-6">
        {showSearch ? (
          // Search results grid
          <div>
            <h2 className="text-2xl font-semibold mb-4">Search Results</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {searchResults.map((movie) => (
                <img
                  key={movie.id}
                  src={`${imgBase}${movie.poster_path}`}
                  alt={movie.title}
                  className="rounded-lg cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => setSelectedMovie(movie)}
                />
              ))}
            </div>
          </div>
        ) : (
          // Genre Rows
          Object.keys(genreMovies).map((genre) => (
            <div key={genre}>
              <h2 className="text-xl font-semibold mb-3">{genre}</h2>
              <div className="flex overflow-x-scroll scrollbar-hide space-x-4">
                {genreMovies[genre].map((movie) => (
                  <img
                    key={movie.id}
                    src={`${imgBase}${movie.poster_path}`}
                    alt={movie.title}
                    className="w-40 h-60 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setSelectedMovie(movie)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}
