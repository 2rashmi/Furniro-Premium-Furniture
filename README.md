# Furniro Furniture E-commerce Website

A modern, responsive furniture e-commerce website built with React and Tailwind CSS, optimized for mobile-first design.

## 🚀 Features

- **Mobile-First Design**: Optimized for mobile devices with responsive layouts
- **Modern UI/UX**: Clean, modern design with smooth animations
- **Product Showcase**: Interactive product grid with hover effects
- **Room Inspiration**: Carousel of beautiful room designs
- **User Community**: Share setup section with image collage
- **Newsletter Signup**: Footer newsletter subscription
- **Responsive Navigation**: Mobile hamburger menu and desktop navigation

## 📁 Project Structure

```
furniro-furniture/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   ├── images/          # All images (hero, products, categories, etc.)
│   │   └── icons/           # SVG icons
│   ├── components/
│   │   ├── Header.js        # Navigation header
│   │   ├── Hero.js          # Hero section
│   │   ├── BrowseRange.js   # Browse categories
│   │   ├── OurProducts.js    # Products grid
│   │   ├── RoomsInspiration.js # Room inspiration carousel
│   │   ├── ShareSetup.js    # User setup gallery
│   │   └── Footer.js         # Footer with newsletter
│   ├── App.js               # Main app component
│   ├── index.js             # React entry point
│   └── index.css            # Tailwind CSS imports
├── package.json
├── tailwind.config.js       # Tailwind configuration
└── postcss.config.js        # PostCSS configuration
```

## 🛠️ Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📱 Mobile Responsiveness

The website is built with a mobile-first approach:

- **Breakpoints**:
  - `sm`: 640px and up
  - `md`: 768px and up
  - `lg`: 1024px and up
  - `xl`: 1280px and up

- **Mobile Optimizations**:
  - Hamburger menu for navigation
  - Single-column product grid
  - Stacked layouts for better mobile experience
  - Touch-friendly buttons and interactions
  - Optimized image sizes for mobile

## 🎨 Design System

### Colors
- **Primary Gold**: `#D4AF37` (Furniro Gold)
- **Brown**: `#8B4513` (Furniro Brown)
- **Beige**: `#F5F5DC` (Furniro Beige)
- **Cream**: `#FFF8DC` (Furniro Cream)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- **Buttons**: Primary and secondary button styles
- **Cards**: Product cards with hover effects
- **Navigation**: Responsive header with mobile menu
- **Forms**: Newsletter signup with validation

## 📂 Resources Folder Structure

### Images Directory (`src/assets/images/`)
```
images/
├── hero/              # Hero section images
├── categories/        # Category images (Dining, Living, Bedroom)
├── products/          # Product images
├── rooms/             # Room inspiration images
├── setups/            # User setup images
└── icons/             # Icon images
```

### Icons Directory (`src/assets/icons/`)
```
icons/
├── navigation/        # Navigation icons
├── user/              # User-related icons
├── actions/           # Action icons (search, cart, etc.)
├── social/            # Social media icons
└── brand/             # Brand logos
```

## 🔧 Customization

### Adding New Products
1. Add product data to `OurProducts.js`
2. Add product images to `src/assets/images/products/`
3. Update the products array with new product information

### Adding New Categories
1. Update the categories array in `BrowseRange.js`
2. Add category images to `src/assets/images/categories/`
3. Update the grid layout if needed

### Styling Customization
1. Modify `tailwind.config.js` for custom colors and fonts
2. Update `src/index.css` for custom component styles
3. Use Tailwind utility classes for responsive design

## 📱 Mobile-First Implementation

### Key Mobile Features:
- **Touch-Friendly**: Large buttons and touch targets
- **Fast Loading**: Optimized images and lazy loading
- **Smooth Scrolling**: Native smooth scrolling behavior
- **Responsive Images**: Different image sizes for different screens
- **Mobile Navigation**: Collapsible hamburger menu

### Responsive Breakpoints:
```css
/* Mobile First Approach */
.container {
  @apply px-4;           /* Mobile: 16px padding */
  @apply sm:px-6;        /* Small: 24px padding */
  @apply lg:px-8;        /* Large: 32px padding */
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

## 📄 License

This project is for educational purposes. All furniture images and designs are for demonstration only.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on mobile and desktop
5. Submit a pull request

## 📞 Support

For questions or support, please contact the development team.

---

**Note**: Replace placeholder images with actual high-quality furniture images for production use. Ensure all images are optimized for web performance.
