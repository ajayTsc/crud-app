import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isAuth, setIsAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem("isAuth");
    navigate("/");
  };

  if (!isAuth) return null; 

  return (
    <nav className="bg-blue-600 text-white  py-3 flex justify-between items-center fixed top-0 left-0 w-full shadow-md z-50 px-16">
      <Link to="/products" className="font-bold text-lg tracking-wide">
        CRUD-APP
      </Link>

   
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
