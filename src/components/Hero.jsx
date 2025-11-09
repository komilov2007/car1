import React from 'react';
import HeroFoto from '../assets/Hero.png';
export default function Hero() {
  return (
    <header className="max-w-6xl mx-auto px-6">
      <div className="relative rounded-xl overflow-hidden mt-6">
        <img
          src={HeroFoto}
          alt="hero"
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center items-center p-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Compact cars
          </h2>
          <p className="text-sm text-gray-200/90 mt-2 max-w-xl text-center">
            Best cars to get you comfortable and where you need to be.
          </p>

          <div className="mt-6 w-full max-w-2xl">
            <div className="flex items-center bg-white rounded-full px-3 py-2 shadow-md w-full">
              <input
                className="flex-1 outline-none px-3 text-gray-700"
                placeholder="Find the car of your dreams"
              />
              <button className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
