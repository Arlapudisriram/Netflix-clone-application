// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-b from-black/80 to-transparent fixed w-full z-50">
//       <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>

//       <div className="hidden md:flex space-x-6 text-sm">
//         <a href="#" className="hover:text-gray-300">Home</a>
//         <a href="#" className="hover:text-gray-300">TV Shows</a>
//         <a href="#" className="hover:text-gray-300">Movies</a>
//         <a href="#" className="hover:text-gray-300">New & Popular</a>
//       </div>

//       {user ? (
//         <div className="relative">
//           {/* Profile Avatar */}
//           <img
//             onClick={() => setOpen(!open)}
//             src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
//             alt="Profile"
//             className="w-10 h-10 rounded-full object-cover cursor-pointer border-2 border-gray-600 hover:border-white"
//           />

//           {/* Dropdown Menu */}
//           {open && (
//             <div className="absolute right-0 mt-2 w-40 bg-black rounded-lg shadow-lg border border-gray-700 text-sm">
//               <ul className="flex flex-col text-gray-300">
//                 <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
//                   Profile
//                 </li>
//                 <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
//                   My List
//                 </li>
//                 <li
//                   onClick={logout}
//                   className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-red-500"
//                 >
//                   Logout
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       ) : (
//         <button className="bg-red-600 px-4 py-2 rounded text-white font-semibold hover:bg-red-700">
//           Sign In
//         </button>
//       )}
//     </nav>
//   );
// }

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FaSearch, FaSignOutAlt } from "react-icons/fa";

export default function Navbar({ onSearch }) {
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery("");
    }
  };

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-b from-black/80 to-transparent fixed w-full z-50">
      <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-gray-800 rounded-lg px-3 py-1 focus-within:ring-2 focus-within:ring-red-600 w-64"
      >
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-transparent outline-none text-sm text-white w-full"
        />
      </form>

      {/* Profile */}
      {user ? (
        <div className="relative">
          <img
            onClick={() => setOpen(!open)}
            src={user.photoURL || "https://i.imgur.com/0y0y0y0.png"}
            alt="Profile"
            className="w-10 h-10 rounded cursor-pointer border-2 border-gray-600 hover:border-white"
          />
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-black rounded-lg shadow-lg border border-gray-700 text-sm">
              <ul className="flex flex-col text-gray-300">
                <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
                  Profile
                </li>
                <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">
                  My List
                </li>
                <li
                  onClick={logout}
                  className="px-4 py-2 hover:bg-gray-800 cursor-pointer text-red-500 flex items-center gap-2"
                >
                  <FaSignOutAlt /> Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      ) : null}
    </nav>
  );
}

