import React from 'react';
import Oka from '../assets/Oka.png';
const Safety = () => {
  return (
    <section className="bg-[#141414] py-16 px-6 flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto rounded-2xl mt-10">
      <div className="max-w-lg mb-10 lg:mb-0">
        <h2 className="text-2xl font-semibold mb-3">
          Car rental keeps you safe
        </h2>
        <p className="text-gray-400 mb-6">
          Disinfection and safety measures applied to all cars before every
          rental. Your health and safety is our top priority.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="bg-[#1b1b1b] p-4 rounded-lg flex items-center gap-3">
            <span className="text-green-400 text-lg">✓</span>
            <p className="text-gray-300 text-sm">Sanitized interiors</p>
          </div>
          <div className="bg-[#1b1b1b] p-4 rounded-lg flex items-center gap-3">
            <span className="text-green-400 text-lg">✓</span>
            <p className="text-gray-300 text-sm">
              Full car cleaning before rent
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <img
          src={Oka}
          alt="Safe car rental"
          className="w-60 h-60 object-cover rounded-full border-4 border-green-600"
        />
      </div>
    </section>
  );
};

export default Safety;
