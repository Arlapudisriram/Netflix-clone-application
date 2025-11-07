import { useEffect, useState } from "react";
import axios from "axios";

const baseUrl = "https://api.themoviedb.org/3";

export default function Banner({ fetchUrl }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(baseUrl + fetchUrl);
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
        ]
      );
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <header
      className="h-[70vh] bg-cover bg-center text-white flex flex-col justify-end p-10"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`,
      }}
    >
      <h1 className="text-4xl font-bold mb-4">{movie?.title || movie?.name}</h1>
      <div className="flex space-x-4">
        <button className="bg-white text-black px-5 py-2 rounded font-semibold">
          ▶ Play
        </button>
        <button className="bg-gray-700 px-5 py-2 rounded font-semibold">
          ℹ More Info
        </button>
      </div>
      <p className="w-1/2 mt-4 text-sm text-gray-200">
        {movie?.overview?.substring(0, 150)}...
      </p>
      <div className="h-[20vh] bg-gradient-to-t from-black w-full absolute bottom-0 left-0"></div>
    </header>
  );
}
