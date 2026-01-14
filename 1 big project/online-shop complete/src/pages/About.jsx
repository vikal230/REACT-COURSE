// About page – static content

import React from 'react';
import Products from './Products';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 md:px-16">
      {/* Main Container */}
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-sm">
        
        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-8">About Zshop</h1>
        
        <p className="text-gray-600 leading-relaxed text-center mb-10">
          Welcome to <span className="text-red-600 font-semibold">Zshop</span>, your one-stop destination for the latest and greatest in electronics. From cutting-edge gadgets to must-have accessories, we're here to power up your tech life with premium products and unbeatable service.
        </p>

        {/* Section: Our Mission */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-red-700 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            At Zshop, our mission is to make innovative technology accessible to everyone. We're passionate about connecting people with the tools and tech they need to thrive in a digital world — all at competitive prices and delivered with speed and care.
          </p>
        </div>

        {/* Section: Why Choose Zshop? */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-red-700 mb-4">Why Choose Zshop?</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Top-quality electronic products from trusted brands</li>
            <li>Lightning-fast and secure shipping</li>
            <li>Reliable customer support, always ready to help</li>
            <li>Easy returns and hassle-free shopping experience</li>
          </ul>
        </div>

        {/* Section: Our Vision */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-red-700 mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            We envision a future where technology elevates everyday life. At Zshop, we're committed to staying ahead of the curve, offering cutting-edge solutions that are both practical and affordable.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-red-700 mb-4">Join the Zshop Family</h3>
          <p className="text-gray-600 mb-6">
            Whether you're a tech enthusiast, a professional, or just looking for something cool and functional — Zshop has something for everyone.
          </p>
          <Link to={'/Products'} className="bg-red-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-red-700 transition"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
