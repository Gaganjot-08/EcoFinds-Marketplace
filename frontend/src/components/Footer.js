// Create this file inside `frontend/src/components/`.
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-gray-800 text-white mt-12">
    <div className="container mx-auto py-8 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="font-bold text-lg mb-2">EcoFinds</h3>
          <p className="text-gray-400">A sustainable marketplace for a better planet.</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Links</h3>
          <ul>
            <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
            <li><Link to="/add-product" className="text-gray-400 hover:text-white">List an Item</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Contact Us</h3>
          <p className="text-gray-400">Phone: 9915217913</p>
          <p><Link to="/contact" className="text-gray-400 hover:text-white">Email Us</Link></p>
        </div>
      </div>
      <div className="text-center text-gray-500 border-t border-gray-700 mt-8 pt-6">
        &copy; {new Date().getFullYear()} EcoFinds. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default Footer;