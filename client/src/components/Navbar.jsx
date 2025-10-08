import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="px-6 py-3 flex justify-between items-center bg-white/30 backdrop-blur-md shadow-md sticky top-0 z-10">
      <h1 className="font-bold text-xl text-gray-800">Intranet Portal</h1>
      <div className="space-x-4 flex items-center">
        {user ? (
          <>
            {/* 👇 Profile icon inside gradient circle */}
            <Link
              to="/profile"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow hover:scale-105 transition"
            >
              👤
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded shadow"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
