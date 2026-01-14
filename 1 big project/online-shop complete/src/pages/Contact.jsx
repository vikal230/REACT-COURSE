// Contact page – static info / form

import React from 'react';

const Contact = () => {
  return (
    <div className="bg-[#1a1a2e] min-h-screen flex items-center justify-center p-6">
      {/* Main Card */}
      <div className="bg-[#2e2e48] w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden p-8 md:p-12 flex flex-col md:flex-row gap-10">
        
        {/* Left Side: Contact Info */}
        <div className="flex-1 text-white">
          <h1 className="text-3xl font-bold mb-6">
            Get in Touch with <span className="text-red-500">Zshop</span>
          </h1>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-200">Contact Info</h3>
              <p className="text-gray-400 text-sm mb-4">Have a question or need support? We're here to help you with your shoping journey.</p>
              
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-3">📍 Address: Pali Sambhal Uttar Pradesh, India</p>
                <p className="flex items-center gap-3">📧 Email: support@zshop.com</p>
                <p className="flex items-center gap-3">📞 Phone: +91 90452 69598</p>
              </div>
            </div>

            {/* Duplicate Info section as per image */}
             <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-200">Contact Info</h3>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-3">📍 Address: Pali Sambhal Uttar Pradesh, India</p>
                <p className="flex items-center gap-3">📧 Email: support@zshop.com</p>
                <p className="flex items-center gap-3">📞 Phone: +91 90452 69598</p>
              </div>
            </div> 
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 space-y-4">
          <div>
            <label className="block text-white text-sm mb-1">Your Name</label>
            <input type="text" placeholder="Vikal Saini" className="w-full p-3 rounded-lg bg-white outline-none text-gray-800" />
          </div>

          <div>
            <label className="block text-white text-sm mb-1">Email Address</label>
            <input type="email" placeholder="vikalsaini@gmail.com" className="w-full p-3 rounded-lg bg-white outline-none text-gray-800" />
          </div>

          <div>
            <label className="block text-white text-sm mb-1">Your Message</label>
            <textarea rows="4" placeholder="Type your message..." className="w-full p-3 rounded-lg bg-[#3d3d5c] outline-none text-white border border-gray-600 focus:border-red-500"></textarea>
          </div>

          <button className="w-full py-3 rounded-lg font-bold text-white bg-gradient-to-r from-red-500 to-purple-600 hover:opacity-90 transition shadow-lg">
            Send Message 🚀
          </button>
        </div>

      </div>
    </div>
  );
};

export default Contact;