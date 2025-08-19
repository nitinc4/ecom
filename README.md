# SportZone - Athletic Performance Store

A high-performance, sports-centric ecommerce store built with React, TypeScript, and Tailwind CSS, powered by Shopify's Storefront API for seamless athletic gear commerce.

## Features

- **Athletic-Focused Design**: Sports-centric UI with dynamic animations and performance-oriented aesthetics
- **Shopify Integration**: Full headless commerce setup optimized for sports equipment
- **Smart Shopping Cart**: Quick-add functionality with athletic gear categorization
- **Performance Catalog**: Browse sports equipment with advanced filtering and search
- **Mobile-First**: Optimized for athletes on-the-go across all devices
- **Lightning Fast**: Optimized performance for quick gear selection and checkout

## Setup Instructions

### 1. Shopify Setup

1. Create a Shopify store at [shopify.com](https://shopify.com)
2. Go to your Shopify Admin → Apps → App and sales channel settings → Develop apps
3. Create a new app with the following permissions:
   - **Storefront API**: Read access to sports products, collections, and checkout
4. Copy your Storefront access token

### 2. Environment Configuration

1. Copy `.env.example` to `.env`
2. Update the values with your Shopify credentials:

```bash
VITE_SHOPIFY_DOMAIN=your-shop.myshopify.com
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-access-token
```

### 3. Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Main navigation
│   ├── Hero.tsx        # Athletic-focused hero section
│   ├── ProductCard.tsx # Sports equipment display cards
│   ├── ProductGrid.tsx # Athletic gear listings
│   └── CartDrawer.tsx  # Performance gear cart
├── contexts/           # React context providers
│   └── CartContext.tsx # Athletic gear cart management
├── lib/                # Utilities and API
│   └── shopify.ts      # Sports-optimized Shopify API
└── App.tsx             # Main sports store application
```

## Key Technologies

- **React 18** with TypeScript for robust performance
- **Tailwind CSS** with custom athletic color schemes
- **Shopify Storefront API** for sports commerce backend
- **Lucide React** for sports and performance icons
- **Vite** for lightning-fast development and building

## Customization

The sports store is designed for athletic brands and retailers:

- **Athletic Colors**: Custom sports-inspired color palette in `tailwind.config.js`
- **Sports Products**: Manage athletic gear through your Shopify admin
- **Performance Layout**: Modify sport-specific components in `src/components/`
- **Brand Identity**: Update sports brand logo and name in `Header.tsx`

## Deployment

The athletic store can be deployed to any static hosting service:

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Support

For issues related to:
- **Shopify Setup**: Check [Shopify's documentation](https://shopify.dev/docs)
- **Sports Store Development**: Review the athletic-focused component files
- **Styling**: Refer to [Tailwind CSS documentation](https://tailwindcss.com/docs)
- **Performance**: Optimized for sports equipment catalogs and quick checkout