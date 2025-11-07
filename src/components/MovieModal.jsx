// import { useEffect, useState } from "react";
// import YouTube from "react-youtube";
// import axios from "axios";

// const baseUrl = "https://api.themoviedb.org/3";
// const imgBase = "https://image.tmdb.org/t/p/original";
// const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";

// export default function MovieModal({ movie, onClose }) {
//   const [trailer, setTrailer] = useState(null);

//   useEffect(() => {
//     async function fetchTrailer() {
//       if (!movie) return;
//       const { data } = await axios.get(
//         `${baseUrl}/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
//       );
//       const trailerVideo = data.results.find((vid) => vid.type === "Trailer");
//       setTrailer(trailerVideo);
//     }
//     fetchTrailer();
//   }, [movie]);

//   if (!movie) return null;

//   return (
//     <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
//       <div className="bg-gray-900 rounded-lg max-w-3xl w-full p-5 relative">
//         <button
//           onClick={onClose}
//           className="absolute right-3 top-3 text-white text-xl"
//         >
//           ✖
//         </button>

//         <img
//           src={`${imgBase}${movie.backdrop_path || movie.poster_path}`}
//           alt={movie.title}
//           className="rounded-lg mb-4"
//         />

//         <h2 className="text-2xl font-bold mb-2">{movie.title || movie.name}</h2>
//         <p className="text-gray-400 mb-4">{movie.overview}</p>
//         <p className="text-sm text-gray-500 mb-2">
//           ⭐ {movie.vote_average} | 📅 {movie.release_date}
//         </p>

//         {trailer ? (
//           <YouTube
//             videoId={trailer.key}
//             opts={{
//               height: "360",
//               width: "100%",
//               playerVars: { autoplay: 1 },
//             }}
//           />
//         ) : (
//           <button
//             className="bg-red-600 px-4 py-2 rounded font-semibold hover:bg-red-700"
//             onClick={() => window.alert("Trailer not available")}
//           >
//             ▶ Play Trailer
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import YouTube from "react-youtube";
// import axios from "axios";

// const baseUrl = "https://api.themoviedb.org/3";
// const imgBase = "https://image.tmdb.org/t/p/original";
// const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";

// export default function MovieModal({ movie, onClose }) {
//   const [trailer, setTrailer] = useState(null);
//   const [showTrailer, setShowTrailer] = useState(false); // new state to toggle trailer

//   useEffect(() => {
//     async function fetchTrailer() {
//       if (!movie) return;
//       const { data } = await axios.get(
//         `${baseUrl}/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
//       );
//       const trailerVideo = data.results.find((vid) => vid.type === "Trailer");
//       setTrailer(trailerVideo);
//     }
//     fetchTrailer();
//   }, [movie]);

//   if (!movie) return null;

//   return (
//     <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
//       <div className="bg-gray-900 rounded-lg max-w-3xl w-full p-5 relative overflow-hidden">
//         {/* Close button */}
//         <button
//           onClick={onClose}
//           className="absolute right-3 top-3 text-white text-xl hover:text-gray-400"
//         >
//           ✖
//         </button>

//         {/* Conditional content */}
//         {!showTrailer ? (
//           <>
//             <img
//               src={`${imgBase}${movie.backdrop_path || movie.poster_path}`}
//               alt={movie.title}
//               className="rounded-lg mb-4"
//             />
//             <h2 className="text-2xl font-bold mb-2">
//               {movie.title || movie.name}
//             </h2>
//             <p className="text-gray-400 mb-4">{movie.overview}</p>
//             <p className="text-sm text-gray-500 mb-2">
//               ⭐ {movie.vote_average} | 📅 {movie.release_date}
//             </p>

//             {trailer ? (
//               <button
//                 className="bg-red-600 px-4 py-2 rounded font-semibold hover:bg-red-700"
//                 onClick={() => setShowTrailer(true)}
//               >
//                 ▶ Play Trailer
//               </button>
//             ) : (
//               <p className="text-gray-400">Trailer not available</p>
//             )}
//           </>
//         ) : (
//           <div className="relative w-full">
//             <YouTube
//               videoId={trailer.key}
//               opts={{
//                 height: "400",
//                 width: "100%",
//                 playerVars: { autoplay: 1 },
//               }}
//             />
//             {/* ⬅ Back button (bottom-left) */}
//             <button
//               onClick={() => setShowTrailer(false)}
//               className="absolute bottom-4 left-4 bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
//             >
//               ⬅ Back to Details
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import YouTube from "react-youtube";
import axios from "axios";

const baseUrl = "https://api.themoviedb.org/3";
const imgBase = "https://image.tmdb.org/t/p/original";
const API_KEY = "73c46a131cf0df3f64edc94cd60c7b13";

export default function MovieModal({ movie, onClose }) {
  const [trailer, setTrailer] = useState(null);
  const [watchLink, setWatchLink] = useState(null);

  useEffect(() => {
    async function fetchData() {
      if (!movie) return;

      // 🎥 Fetch trailer
      const { data } = await axios.get(
        `${baseUrl}/movie/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
      );
      const trailerVideo = data.results.find((vid) => vid.type === "Trailer");
      setTrailer(trailerVideo);

      // 🍿 Fetch streaming provider info
      const providersRes = await axios.get(
        `${baseUrl}/movie/${movie.id}/watch/providers?api_key=${API_KEY}`
      );
      const providers = providersRes.data.results?.US || providersRes.data.results?.IN;

      if (providers?.link) {
        setWatchLink(providers.link);
      } else {
        setWatchLink(null);
      }
    }

    fetchData();
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg max-w-3xl w-full p-5 relative">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-white text-xl"
        >
          ✖
        </button>

        <img
          src={`${imgBase}${movie.backdrop_path || movie.poster_path}`}
          alt={movie.title}
          className="rounded-lg mb-4"
        />

        <h2 className="text-2xl font-bold mb-2">{movie.title || movie.name}</h2>
        <p className="text-gray-400 mb-4">{movie.overview}</p>
        <p className="text-sm text-gray-500 mb-2">
          ⭐ {movie.vote_average} | 📅 {movie.release_date}
        </p>

        <div className="flex gap-3">
          {trailer && (
            <button
              className="bg-red-600 px-4 py-2 rounded font-semibold hover:bg-red-700"
              onClick={() =>
                window.open(
                  `https://www.youtube.com/watch?v=${trailer.key}`,
                  "_blank"
                )
              }
            >
              ▶ Play Trailer
            </button>
          )}

          {watchLink ? (
            <button
              className="bg-gray-700 px-4 py-2 rounded font-semibold hover:bg-gray-600"
              onClick={() => window.open(watchLink, "_blank")}
            >
              🎥 Play Movie
            </button>
          ) : (
            <button
              className="bg-gray-700 px-4 py-2 rounded font-semibold hover:bg-gray-600"
              onClick={() =>
                window.open(
                  `https://www.netflix.com/search?q=${encodeURIComponent(
                    movie.title || movie.name
                  )}`,
                  "_blank"
                )
              }
            >
              🔍 Search on Netflix
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
