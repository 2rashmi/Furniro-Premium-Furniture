import React, { useState } from 'react';
// Import room inspiration images from Resources folder
import roomImage1 from '../assets/Resources/Rectangle 41.png';
import roomImage2 from '../assets/Resources/Rectangle 43.png';
import roomImage3 from '../assets/Resources/Rectangle 44.png';

const RoomsInspiration = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const roomInspirations = [
    {
      id: 1,
      title: 'Bed Room',
      subtitle: 'Inner Peace',
      image: roomImage1,
      description: 'A serene bedroom design with calming colors and minimalist furniture'
    },
    {
      id: 2,
      title: 'Living Room',
      subtitle: 'Cozy Comfort',
      image: roomImage2,
      description: 'A warm and inviting living space perfect for relaxation'
    },
    {
      id: 3,
      title: 'Dining Room',
      subtitle: 'Elegant Dining',
      image: roomImage3,
      description: 'Sophisticated dining area with modern furniture and lighting'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % roomInspirations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + roomInspirations.length) % roomInspirations.length);
  };

  return (
    <section className="py-16 lg:py-24 bg-furniro-cream">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content Section */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              50+ Beautiful rooms inspiration
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our designer already made a lot of beautiful prototype of rooms that inspire you.
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              Explore More
            </button>
          </div>

          {/* Image Carousel Section */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Main Image */}
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg relative">
                <img 
                  src={roomInspirations[currentSlide].image} 
                  alt={roomInspirations[currentSlide].description}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Text */}
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-sm font-medium mb-1">
                      {String(currentSlide + 1).padStart(2, '0')} - {roomInspirations[currentSlide].title}
                    </p>
                    <p className="text-lg font-bold">
                      {roomInspirations[currentSlide].subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Pagination Dots */}
              <div className="flex justify-center space-x-2 mt-4">
                {roomInspirations.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide 
                        ? 'bg-furniro-gold' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomsInspiration;
