import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-16 py-10 bg-[#0b0b0b] text-gray-400 text-sm">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
        <div>
          <h4 className="text-white mb-3 font-semibold">Car rental</h4>
          <p>We provide reliable and safe car rental services for everyone.</p>
        </div>
        <div>
          <h4 className="text-white mb-3 font-semibold">Help</h4>
          <ul className="space-y-2">
            <li>Support Center</li>
            <li>FAQs</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white mb-3 font-semibold">Company</h4>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white mb-3 font-semibold">Our Location</h4>
          <p>1234 Green Road, Cityville</p>
          <p>+1 (234) 567-890</p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-5 text-center text-gray-500 text-xs">
        © 2025 Car Rental | All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
