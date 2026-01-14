// Website footer section

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0b1220] to-[#020617] text-slate-300 px-20 py-12">
      
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-red-500 text-2xl font-bold mb-3">Zshop</h2>
          <p className="text-sm mb-2">
            Powering Your World with the Best in Electronics.
          </p>
          <p className="text-sm">123 Electronics St, Style City, NY 10001</p>
          <p className="text-sm">Email: support@Zshop.com</p>
          <p className="text-sm">Phone: (123) 456-7890</p>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Order Tracking</li>
            <li className="hover:text-white cursor-pointer">Size Guide</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <span className="cursor-pointer hover:text-white">f</span>
            <span className="cursor-pointer hover:text-white">📷</span>
            <span className="cursor-pointer hover:text-white">🐦</span>
            <span className="cursor-pointer hover:text-white">📌</span>
          </div>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Stay in the Loop
          </h3>
          <p className="text-sm mb-4">
            Subscribe to get special offers, free giveaways, and more
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="px-3 py-2 rounded-md bg-slate-800 text-sm outline-none w-full"
            />
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 mt-10 pt-4 text-center text-sm">
        © 2025 <span className="text-red-500">Zshop</span>. All rights reserved
      </div>

    </footer>
  );
};

export default Footer;
