import React from 'react';
import Ford from '../assets/Ford.png';
const Brands = () => {
  return (
    <section className="py-10 text-center">
      <p className="text-gray-400 mb-6">More than 50 brands of cars</p>
      <div className="flex flex-wrap justify-center gap-10 opacity-90">
        <img src={Ford} alt="Ford" className="h-6" />
        <img src={Ford} alt="Nissan" className="h-6" />
        <img src={Ford} alt="Toyota" className="h-6" />
        <img src={Ford} alt="Dodge" className="h-6" />
        <img src={Ford} alt="Hyundai" className="h-6" />
        <img src={Ford} alt="Jeep" className="h-6" />
      </div>
    </section>
  );
};

export default Brands;
