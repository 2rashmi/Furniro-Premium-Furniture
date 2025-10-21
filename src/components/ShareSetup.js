import React from 'react';
// Import setup images from Resources folder - mapped to correct content
import setup1 from '../assets/Resources/Rectangle 41.png'; // Modern open-shelf bookcase
import setup2 from '../assets/Resources/Rectangle 43.png'; // Clean white desk with laptop
import setup3 from '../assets/Resources/Rectangle 44.png'; // Bright dining area
import setup4 from '../assets/Resources/Rectangle 25.png'; // Vintage olive green armchair
import setup5 from '../assets/Resources/Rectangle 40.png'; // Contemporary dining room
import setup6 from '../assets/Resources/Rectangle 36.png'; // Luxurious bedroom
import setup7 from '../assets/Resources/Rectangle 37.png'; // Wooden stools with vase
import setup8 from '../assets/Resources/Rectangle 38.png'; // Beige wall with picture
import setup9 from '../assets/Resources/Rectangle 39.png'; // Modern kitchen

const ShareSetup = () => {
  const setupImages = [
    { id: 1, image: setup1, alt: 'Modern open-shelf bookcase with books and plants' },
    { id: 2, image: setup2, alt: 'Clean white desk with laptop and vintage radio' },
    { id: 3, image: setup3, alt: 'Bright dining area with wooden table and chairs' },
    { id: 4, image: setup4, alt: 'Vintage olive green velvet armchair' },
    { id: 5, image: setup5, alt: 'Contemporary dining room with dark table and chandelier' },
    { id: 6, image: setup6, alt: 'Luxurious bedroom with beige headboard and tufted bench' },
    { id: 7, image: setup7, alt: 'Wooden stools with ceramic vase and vintage camera' },
    { id: 8, image: setup8, alt: 'Beige wall with framed picture and white vase' },
    { id: 9, image: setup9, alt: 'Modern kitchen with wooden shelf and copper pots' }
  ];

  return (
    <section className="py-16 lg:py-24 bg-black">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-gray-300 mb-2">
            Share your setup with
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            #FurniroFurniture
          </h2>
        </div>

        {/* Image Collage Grid - Masonry Style */}
        <div className="grid grid-cols-3 gap-2 lg:gap-4">
          {setupImages.map((item, index) => {
            // Define different aspect ratios for masonry effect
            const getAspectRatio = (index) => {
              switch(index) {
                case 0: return 'aspect-[3/4]'; // Tall vertical
                case 1: return 'aspect-[4/3]'; // Wide horizontal
                case 2: return 'aspect-[3/4]'; // Tall vertical
                case 3: return 'aspect-[3/5]'; // Medium vertical
                case 4: return 'aspect-[3/4]'; // Tall vertical
                case 5: return 'aspect-[3/5]'; // Medium vertical
                case 6: return 'aspect-[3/4]'; // Short vertical
                case 7: return 'aspect-[3/5]'; // Medium vertical
                case 8: return 'aspect-[4/3]'; // Wide horizontal
                default: return 'aspect-square';
              }
            };

            return (
              <div 
                key={item.id}
                className={`group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer ${getAspectRatio(index)}`}
              >
                <img 
                  src={item.image} 
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.log('Image failed to load:', item.id, item.image);
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback for failed images */}
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center" style={{display: 'none'}}>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-furniro-gold rounded-full mx-auto mb-2 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <p className="text-furniro-gold font-semibold text-xs">Setup {item.id}</p>
                    <p className="text-xs text-gray-400">Image not found</p>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-3">
                      <svg className="w-6 h-6 text-furniro-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-300 mb-6">
            Join our community and share your beautiful furniture setups!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-furniro-gold text-white px-8 py-4 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-300">
              Share Your Setup
            </button>
            <button className="border-2 border-furniro-gold text-furniro-gold px-8 py-4 rounded-md font-semibold hover:bg-furniro-gold hover:text-white transition-all duration-300">
              View Gallery
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareSetup;
