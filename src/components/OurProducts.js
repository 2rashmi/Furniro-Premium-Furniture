import React, { useState } from 'react';
// Import product images from Resources folder
import product1 from '../assets/Resources/Rectangle 25.png';
import product2 from '../assets/Resources/image 8.png';
import product3 from '../assets/Resources/Rectangle 36.png';
import product4 from '../assets/Resources/Rectangle 37.png';
import product5 from '../assets/Resources/Rectangle 38.png';
import product6 from '../assets/Resources/Rectangle 39.png';
import product7 from '../assets/Resources/Rectangle 40.png';
import product8 from '../assets/Resources/Rectangle 45.png';

const OurProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Syltherine',
      description: 'Stylish cafe chair',
      price: '2.500.000',
      originalPrice: '3.500.000',
      badge: { type: 'sale', value: '-30%' },
      image: product1
    },
    {
      id: 2,
      name: 'Leviosa',
      description: 'Stylish cafe chair',
      price: '2.500.000',
      badge: null,
      image: product2
    },
    {
      id: 3,
      name: 'Lolito',
      description: 'Luxury big sofa',
      price: '7.000.000',
      originalPrice: '14.000.000',
      badge: { type: 'sale', value: '-50%' },
      image: product3
    },
    {
      id: 4,
      name: 'Grifo',
      description: 'Night lamp',
      price: '1.500.000',
      badge: null,
      image: product4
    },
    {
      id: 5,
      name: 'Muggo',
      description: 'Small mug',
      price: '150.000',
      badge: { type: 'new', value: 'New' },
      image: product5
    },
    {
      id: 6,
      name: 'Pingky',
      description: 'Cute bed set',
      price: '7.000.000',
      originalPrice: '14.000.000',
      badge: { type: 'sale', value: '-50%' },
      image: product6
    },
    {
      id: 7,
      name: 'Potty',
      description: 'Minimalist flower pot',
      price: '500.000',
      badge: { type: 'new', value: 'New' },
      image: product7
    },
    {
      id: 8,
      name: 'Respira',
      description: 'Outdoor bar table and stool',
      price: '500.000',
      badge: { type: 'new', value: 'New' },
      image: product8
    }
  ];

  const getBadgeColor = (badge) => {
    if (badge?.type === 'sale') return 'bg-red-600';
    if (badge?.type === 'new') return 'bg-teal-600';
    return 'bg-gray-500';
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
        </div>

        {/* Products Grid - 2x4 layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.description}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.log('Image failed to load:', product.name, product.image);
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback for failed images */}
                <div className="w-full h-full bg-gradient-to-br from-furniro-beige to-furniro-cream flex items-center justify-center" style={{display: 'none'}}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-furniro-gold rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <p className="text-furniro-gold font-semibold text-sm">{product.name}</p>
                    <p className="text-xs text-gray-600">Image not found</p>
                  </div>
                </div>

                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-3 right-3 ${getBadgeColor(product.badge)} text-white text-xs font-bold px-3 py-1 rounded-md`}>
                    {product.badge.value}
                  </div>
                )}

                {/* Mobile Overlay - Only for specific product (Pingky - product id 6) */}
                {product.id === 6 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center md:hidden">
                    <div className="flex space-x-2">
                      <button className="bg-white text-gray-900 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors">
                        Add to cart
                      </button>
                    </div>
                  </div>
                )}

                {/* Desktop Hover Overlay */}
                {hoveredProduct === product.id && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center hidden md:flex">
                    <div className="flex space-x-2">
                      <button className="bg-white text-gray-900 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors">
                        Add to cart
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  {product.description}
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">
                    Rp {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      Rp {product.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              {/* Mobile Action Icons - Only for specific product (Pingky - product id 6) */}
              {product.id === 6 && (
                <div className="absolute top-3 left-3 flex flex-col space-y-2 md:hidden">
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </button>
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </button>
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Desktop Hover Action Icons */}
              {hoveredProduct === product.id && (
                <div className="absolute top-3 left-3 flex space-x-2 hidden md:flex">
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </button>
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </button>
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Show More
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
