import React from 'react';
import Spark from '../assets/Spark.png';
export default function CarCard({ car }) {
  return (
    <article className="bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-lg transition">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h4 className="font-semibold">{car.title}</h4>
          <p className="text-xs text-gray-400">{car.type}</p>
        </div>
        <img
          src={Spark}
          alt={car.title}
          className="w-28 h-16 object-cover rounded-md"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-gray-300">
        <div>
          <span className="font-medium block">5 Seats</span>
          <span className="text-gray-400">5 seats</span>
        </div>
        <div>
          <span className="font-medium block">Automatic</span>
          <span className="text-gray-400">Automatic</span>
        </div>
        <div>
          <span className="font-medium block">18 / 23 km</span>
          <span className="text-gray-400">1 hr / 25 km</span>
        </div>
      </div>
    </article>
  );
}
