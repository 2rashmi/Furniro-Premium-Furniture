# Images Directory

This directory contains all the images used in the Furniro furniture website.

## Directory Structure

```
src/assets/images/
├── hero/
│   ├── hero-banner.jpg          # Main hero section image
│   └── hero-banner-mobile.jpg  # Mobile optimized hero image
├── categories/
│   ├── dining.jpg              # Dining category image
│   ├── living.jpg              # Living room category image
│   └── bedroom.jpg             # Bedroom category image
├── products/
│   ├── syltherine.jpg          # Syltherine product image
│   ├── leviosa.jpg             # Leviosa product image
│   ├── lolito.jpg              # Lolito product image
│   ├── grifo.jpg               # Grifo product image
│   ├── muggo.jpg               # Muggo product image
│   ├── pingky.jpg              # Pingky product image
│   └── potty.jpg               # Potty product image
├── rooms/
│   ├── bedroom-1.jpg           # Bedroom inspiration 1
│   ├── living-1.jpg            # Living room inspiration 1
│   ├── dining-1.jpg            # Dining room inspiration 1
│   └── ...                     # Additional room images
├── setups/
│   ├── setup-1.jpg             # User setup image 1
│   ├── setup-2.jpg             # User setup image 2
│   └── ...                     # Additional setup images
└── icons/
    ├── logo.svg                # Furniro logo SVG
    ├── user.svg                # User icon
    ├── search.svg              # Search icon
    ├── heart.svg               # Heart/Wishlist icon
    └── cart.svg                # Shopping cart icon
```

## Image Specifications

### Hero Images
- **Desktop**: 1200x800px minimum
- **Mobile**: 600x400px minimum
- **Format**: JPG or WebP
- **Quality**: High resolution for hero sections

### Product Images
- **Size**: 400x400px (square aspect ratio)
- **Format**: JPG or WebP
- **Quality**: High resolution with good lighting
- **Background**: White or transparent

### Category Images
- **Size**: 400x500px (4:5 aspect ratio)
- **Format**: JPG or WebP
- **Quality**: High resolution lifestyle images

### Room Inspiration Images
- **Size**: 600x400px (3:2 aspect ratio)
- **Format**: JPG or WebP
- **Quality**: High resolution interior photos

### Setup Images
- **Size**: Various (masonry layout)
- **Format**: JPG or WebP
- **Quality**: User-generated content, various sizes

## Usage in Components

```jsx
// Import images
import heroImage from '../assets/images/hero/hero-banner.jpg';
import diningImage from '../assets/images/categories/dining.jpg';
import syltherineImage from '../assets/images/products/syltherine.jpg';

// Use in components
<img src={heroImage} alt="Hero Banner" />
<img src={diningImage} alt="Dining Category" />
<img src={syltherineImage} alt="Syltherine Product" />
```

## Optimization Tips

1. **Use WebP format** for better compression
2. **Implement lazy loading** for images below the fold
3. **Use responsive images** with srcset for different screen sizes
4. **Compress images** before adding to the project
5. **Use appropriate alt text** for accessibility
