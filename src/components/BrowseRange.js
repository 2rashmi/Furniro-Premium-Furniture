import React from 'react';
// Import category images from Resources folder
import diningImage from '../assets/Resources/image 3.png';
import livingImage from '../assets/Resources/image 4.png';
import bedroomImage from '../assets/Resources/image 6.png';

const BrowseRange = () => {
  const categories = [
    {
      id: 1,
      name: 'Dining',
      image: diningImage,
      description: 'Elegant dining furniture for your home'
    },
    {
      id: 2,
      name: 'Living',
      image: livingImage,
      description: 'Comfortable living room furniture'
    },
    {
      id: 3,
      name: 'Bedroom',
      image: bedroomImage,
      description: 'Beautiful bedroom furniture sets'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Browse The Range
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                {/* Category Image */}
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.description}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Category Name */}
                <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm p-4">
                  <h3 className="text-xl font-semibold text-gray-900 text-center">
                    {category.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseRange;
