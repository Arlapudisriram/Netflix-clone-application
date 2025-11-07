// import { useEffect, useState } from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import MovieRow from "./components/MovieRow";
// import Login from "./pages/Login";
// import { useAuth } from "./context/AuthContext";
// import { fetchMovies } from "./api/tmdb";

// export default function App() {
//   const { user } = useAuth();
//   const [trending, setTrending] = useState([]);
//   const [topRated, setTopRated] = useState([]);

//   useEffect(() => {
//     const loadMovies = async () => {
//       const trendingData = await fetchMovies("popular");
//       const topRatedData = await fetchMovies("top_rated");
//       setTrending(trendingData);
//       setTopRated(topRatedData);
//     };
//     loadMovies();
//   }, []);

//   if (!user) return <Login />;

//   return (
//     <div>
//       <Navbar />
//       <Hero />
//       <div className="-mt-20 relative z-10">
//         <MovieRow title="Trending Now" movies={trending} />
//         <MovieRow title="Top Rated" movies={topRated} />
//       </div>
//     </div>
//   );
// }
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Home from "./pages/Home";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="text-white text-center mt-20">Loading...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
