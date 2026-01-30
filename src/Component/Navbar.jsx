import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  

  const handleContactClick = () => {
    navigate("/Contact");
    setMenuOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 z-50 w-full backdrop-blur-md bg-black/30 text-white">
      <nav className="flex justify-between items-center px-4 py-3 max-w-7xl mx-auto">

        {/* Logo */}
        <h1 className="text-3xl md:text-5xl font-mono bg-gradient-to-r from-green-400 via-blue-500 to-yellow-300 bg-clip-text text-transparent uppercase">
          Portfolio
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 text-xl">
          <Link className="font-medium uppercase hover:underline" to="/">Home</Link>
          <Link className="font-medium uppercase hover:underline" to="/Skills">Skills</Link>
           <Link className="font-medium uppercase hover:underline" to="/Projects">Projects</Link>
          <Link className="font-medium uppercase hover:underline" to="/Education">Education</Link>

          {/* Contact Button */}
          <button
            onClick={handleContactClick}
            className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-semibold hover:scale-105 hover:text-black active:scale-95 transition"
          >
            Let's Connect---
          </button>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-8 h-1 bg-white transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-8 h-1 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-8 h-1 bg-white transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex stair flex-col items-center gap-6 py-8 bg-black/70 backdrop-blur-md text-lg">
          <Link onClick={() => setMenuOpen(false)} to="/" className=" hover:bg-amber-400 font-bold text-2xl w-70 text-center p-2 rounded-full uppercase">Home</Link>
          <Link onClick={() => setMenuOpen(false)} to="/Skills" className="uppercase hover:bg-amber-400 font-bold text-2xl w-70 text-center p-2 rounded-full">Skills</Link>
            <Link onClick={() => setMenuOpen(false)} to="/Projects" className="uppercase hover:bg-amber-400 font-bold text-2xl w-70 text-center p-2 rounded-full">Projects</Link>
          <Link onClick={() => setMenuOpen(false)} to="/Education" className="uppercase hover:bg-amber-400 font-bold text-2xl w-70 text-center p-2 rounded-full">Education</Link>

          {/* Mobile Contact Button */}
          <button
            onClick={handleContactClick}
            className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-400 to-pink-300 font-semibold hover:scale-105 active:scale-95 transition"
          >
            Contact Me
          </button>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
