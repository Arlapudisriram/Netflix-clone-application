import MovieCard from "./MovieCard";

function MovieRow({ title, movies }) {
  return (
    <div className="px-8 mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <div className="flex space-x-3 overflow-x-scroll scrollbar-hide">
        {movies.map((movie, i) => (
          <MovieCard key={i} img={movie.img} title={movie.title} />
        ))}
      </div>
    </div>
  );
}


export default  MovieRow;