import React, { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <span className="text-emerald-400 font-bold text-xl">Car rental</span>

        <ul className="hidden md:flex gap-6 text-sm text-gray-300">
          <li>Categories</li>
          <li>About Us</li>
          <li>Help center</li>
        </ul>
      </div>

      <div className="flex items-center gap-4">
        <a href="#" className="text-gray-300 text-sm hidden sm:inline">
          +1 855 420 0000
        </a>
        <button className="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm">
          Login
        </button>

        {/* Menu button for mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-300 focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                menuOpen
                  ? 'M6 18L18 6M6 6l12 12'
                  : 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-800 flex flex-col items-center py-4 gap-4 md:hidden z-50">
          <a href="#">Categories</a>
          <a href="#">About Us</a>
          <a href="#">Help center</a>
          <a href="#">Login</a>
        </div>
      )}
    </nav>
  );
}
