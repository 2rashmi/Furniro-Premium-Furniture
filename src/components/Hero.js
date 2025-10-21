import React from 'react';
// Import hero images from Resources folder
import heroImage from '../assets/Resources/scandinavian-interior-mockup-wall-decal-background 1.png';

const Hero = () => {
  return (
    <section className="bg-furniro-cream min-h-screen flex items-center">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Hero Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="max-w-lg mx-auto lg:mx-0">
              <div className="inline-block bg-furniro-gold text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
                New Arrival
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Discover Our New Collection
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>
              
              <button className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                BUY NOW
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Hero image from Resources folder */}
              <div className="aspect-square lg:aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={heroImage} 
                  alt="Beautiful furniture collection"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-furniro-gold bg-opacity-20 rounded-full hidden lg:block"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-furniro-gold bg-opacity-30 rounded-full hidden lg:block"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
