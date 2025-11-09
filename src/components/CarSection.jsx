import React from 'react';
import CarCard from './CarCard';

export default function CarSection() {
  const cars = [
    { title: 'Ford Fiesta', type: 'Economy Car', img: '/cars/ford-fiesta.jpg' },
    {
      title: 'Nissan Versa',
      type: 'Compact Car',
      img: '/cars/nissan-versa.jpg',
    },
    {
      title: 'Toyota Corolla',
      type: 'Mid-size Car',
      img: '/cars/toyota-corolla.jpg',
    },
    {
      title: 'Nissan Rogue',
      type: 'Mid-size SUV',
      img: '/cars/nissan-rogue.jpg',
    },
    {
      title: 'Chevy Traverse',
      type: 'Full-size SUV',
      img: '/cars/chevy-traverse.jpg',
    },
    {
      title: 'Nissan Altima',
      type: 'Full-size Car',
      img: '/cars/nissan-altima.jpg',
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 mt-10 text-center">
      <h3 className="text-xl sm:text-2xl font-semibold">
        Choose the car of your dreams
      </h3>
      <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
        We provide our customers with the most incredible driving emotions. That
        is why there are only world-class cars in our fleet.
      </p>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button className="bg-emerald-500 px-4 py-2 rounded-full text-sm">
          Compact
        </button>
        <button className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-full text-sm">
          Sports cars
        </button>
        <button className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-full text-sm">
          Vans
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car, i) => (
          <CarCard key={i} car={car} />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button className="bg-emerald-500 px-6 py-2 rounded-full">
          View all cars
        </button>
      </div>
    </section>
  );
}
