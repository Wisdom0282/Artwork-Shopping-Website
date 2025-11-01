// Site Configuration - Easily modify these settings to customize your store

export const siteConfig = {
  // Store Information
  name: "CreativeSpace",
  description: "Premium artwork, frames and interior design materials for creative professionals",
  tagline: "Elevate Your Creative Workspace",
  
  // Currency
  currency: {
    symbol: "₦",
    code: "NGN",
    name: "Nigerian Naira"
  },
  
  // Shipping
  shipping: {
    flatRate: 5000, // ₦5,000
    freeShippingThreshold: 50000 // Free shipping over ₦50,000
  },
  
  // Contact
  contact: {
    email: "hello@creativespace.ng",
    phone: "+234 800 123 4567",
    address: "123 Creative Avenue, Lagos, Nigeria"
  },
  
  // Social Media
  social: {
    instagram: "https://instagram.com/creativespace",
    twitter: "https://twitter.com/creativespace",
    facebook: "https://facebook.com/creativespace"
  },
  
  // Payment Options
  payment: {
    enabled: true,
    methods: ['card', 'bank_transfer', 'ussd'],
    testMode: true, // Set to false in production
  },
  
  // Features
  features: {
    newsletter: true,
    wishlist: true,
    reviews: true,
    quickView: true
  }
};

export default siteConfig;
