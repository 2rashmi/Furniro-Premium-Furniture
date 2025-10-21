import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing with email:', email);
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-furniro-gold rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-2xl font-bold">Furniro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              400 University Drive Suite 201<br />
              Coral Gables, FL 33134 USA
            </p>
          </div>

          {/* Links and Help - Side by side on mobile */}
          <div className="md:col-span-1 lg:col-span-2">
            <div className="grid grid-cols-2 gap-8">
              {/* Links */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Links</h3>
                <ul className="space-y-2">
                  <li><a href="#home" className="text-gray-400 hover:text-furniro-gold transition-colors">Home</a></li>
                  <li><a href="#shop" className="text-gray-400 hover:text-furniro-gold transition-colors">Shop</a></li>
                  <li><a href="#about" className="text-gray-400 hover:text-furniro-gold transition-colors">About</a></li>
                  <li><a href="#contact" className="text-gray-400 hover:text-furniro-gold transition-colors">Contact</a></li>
                </ul>
              </div>

              {/* Help */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Help</h3>
                <ul className="space-y-2">
                  <li><a href="#payment" className="text-gray-400 hover:text-furniro-gold transition-colors">Payment Options</a></li>
                  <li><a href="#returns" className="text-gray-400 hover:text-furniro-gold transition-colors">Returns</a></li>
                  <li><a href="#privacy" className="text-gray-400 hover:text-furniro-gold transition-colors">Privacy Policies</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-furniro-gold focus:ring-1 focus:ring-furniro-gold transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-furniro-gold text-white px-6 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-furniro-gold focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 Furniro. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm">
              Powered by Aerix Global
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
