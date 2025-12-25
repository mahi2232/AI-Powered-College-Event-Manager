import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import collegeLogo from "../assets/clg-logo.png";
import sideText from "../assets/eventManager.jpeg";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userRole, logout } = useAuth();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-(--seven) backdrop-blur-md shadow-lg shadow-black fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 rounded-full">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        <Link to="/" className="flex items-center">
          <img
            src={collegeLogo}
            alt="Hindustan College of Science & Technology"
            className="h-10 sm:h-12 object-contain"
          />
        </Link>

        <div className="flex items-center gap-4">

          {user && (
            <span className="text-2xl font-bold text-black font-serif">
              Hi, {user.fullName}
            </span>
          )}

          {userRole === "society" && (
            location.pathname.startsWith("/society") ? (
              <Link to="/" className="text-black text-sm font-bold hover:text-gray-500">
                Home
              </Link>
            ) : (
              <Link to="/society" className="text-black text-sm font-bold hover:text-gray-500">
                Society Dashboard
              </Link>
            )
          )}

          {!user ? (
            isAuthPage ? (
              <Link to="/" className="flex items-center">
                <img
                  src={sideText}
                  alt="Event Manager"
                  className="h-17 sm:h-12 object-contain"
                />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-gray-900 text-white px-5 py-3 rounded-md text-base font-semibold hover:shadow-sm shadow-black"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gray-900 text-white px-5 py-3 rounded-md text-base font-semibold hover:shadow-sm shadow-black"
                >
                  Sign Up
                </Link>
              </>
            )
          ) : (
            <>
              {location.pathname !== "/profile" && userRole === "student" && (
                <Link to="/profile" className="text-black text-sm font-bold hover:text-gray-500">
                  Profile
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="bg-gray-900 text-white px-5 py-3 rounded-md text-base font-semibold hover:shadow-sm shadow-black"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
