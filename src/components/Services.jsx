import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Book online, pay online',
      desc: 'Enjoy fast booking and secure payment. Add to cart and go!',
    },
    {
      title: 'Guaranteed car reservation',
      desc: 'Instant confirmation and ready-to-drive vehicles.',
    },
    {
      title: 'Unparalleled customer service',
      desc: '24/7 support wherever your journey takes you.',
    },
    {
      title: 'No reservation or booking fees',
      desc: 'Enjoy transparent pricing and no hidden costs.',
    },
  ];

  return (
    <section className="text-center py-12">
      <h2 className="text-2xl font-semibold mb-3">Unparalleled service</h2>
      <p className="text-gray-400 max-w-xl mx-auto">
        Whether you are booking for business or leisure, we guarantee a seamless
        car rental experience.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 px-6 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-[#1b1b1b] p-6 rounded-xl text-left hover:bg-[#222] transition"
          >
            <h3 className="font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
