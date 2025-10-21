# Icons Directory

This directory contains all the SVG icons used in the Furniro furniture website.

## Directory Structure

```
src/assets/icons/
├── navigation/
│   ├── menu.svg                # Hamburger menu icon
│   ├── close.svg               # Close menu icon
│   ├── arrow-left.svg          # Left arrow for carousel
│   └── arrow-right.svg         # Right arrow for carousel
├── user/
│   ├── user.svg               # User profile icon
│   ├── user-circle.svg         # User circle icon
│   └── user-outline.svg        # User outline icon
├── actions/
│   ├── search.svg              # Search icon
│   ├── heart.svg               # Heart/Wishlist icon
│   ├── cart.svg                # Shopping cart icon
│   ├── share.svg               # Share icon
│   ├── compare.svg             # Compare icon
│   └── like.svg                # Like icon
├── social/
│   ├── facebook.svg            # Facebook icon
│   ├── twitter.svg             # Twitter icon
│   ├── instagram.svg           # Instagram icon
│   └── pinterest.svg           # Pinterest icon
└── brand/
    ├── logo.svg                # Furniro logo
    ├── logo-icon.svg           # Furniro logo icon only
    └── favicon.svg             # Favicon
```

## Icon Specifications

### SVG Format
- **Format**: SVG (Scalable Vector Graphics)
- **Size**: 24x24px base size
- **Stroke**: 2px stroke width for outline icons
- **Fill**: Current color for filled icons
- **ViewBox**: 0 0 24 24

### Color Usage
- **Default**: Current text color
- **Hover**: Furniro gold (#D4AF37)
- **Active**: Darker shade of gold
- **Disabled**: Gray (#6B7280)

## Usage in Components

```jsx
// Import icons
import { ReactComponent as SearchIcon } from '../assets/icons/actions/search.svg';
import { ReactComponent as HeartIcon } from '../assets/icons/actions/heart.svg';
import { ReactComponent as CartIcon } from '../assets/icons/actions/cart.svg';

// Use in components
<button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
  <SearchIcon className="w-6 h-6" />
</button>
```

## Icon Library Recommendations

For additional icons, consider using:
- **Heroicons** (https://heroicons.com/)
- **Lucide** (https://lucide.dev/)
- **Feather Icons** (https://feathericons.com/)

## Custom Icon Component

```jsx
// Icon component for consistent styling
const Icon = ({ name, className = "w-6 h-6", ...props }) => {
  const icons = {
    search: SearchIcon,
    heart: HeartIcon,
    cart: CartIcon,
    // ... other icons
  };
  
  const IconComponent = icons[name];
  return IconComponent ? <IconComponent className={className} {...props} /> : null;
};

// Usage
<Icon name="search" className="w-5 h-5" />
```

## Accessibility

- Always include appropriate `aria-label` attributes
- Use semantic HTML for icon buttons
- Ensure sufficient color contrast
- Provide text alternatives where necessary
