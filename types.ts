
export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Frontend' | 'Full Stack' | 'AI' | 'Mobile' | 'Limited Edition' | 'Bundle' | 'Collection';
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  stats?: { label: string; value: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
  logo?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'Tools' | 'Design';
  fullMark: number;
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: 'Audio' | 'Wearables' | 'Accessories';
  specs: string[];
  rating?: number;
  reviews?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  items: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: 'User' | 'Admin';
}

export enum SectionId {
  HERO = 'hero',
  ABOUT = 'about',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  EXPERIENCE = 'experience',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact'
}

export enum Page {
  HOME = 'home',
  SHOP = 'shop',
  ORDER = 'order',
  CART = 'cart',
  STORY = 'story',
  LOGIN = 'login',
  SIGNUP = 'signup',
  DASHBOARD = 'dashboard',
  PRODUCT_DETAILS = 'product_details'
}

export type Language = 'en' | 'ar';

export interface Translations {
  nav: {
    home: string;
    shop: string;
    story: string;
    order: string;
    dashboard: string;
    login: string;
    signout: string;
    navigate: string;
  };
  hero: {
    title1: string;
    title2: string;
    title3: string;
    cta: string;
    view3d: string;
    feature1: string;
    feature2: string;
    feature3: string;
  };
  shop: {
    title: string;
    subtitle: string;
    filter: string;
    addToCart: string;
    viewDetails: string;
    filters: string[];
  };
  cart: {
    title: string;
    empty: string;
    shopNow: string;
    summary: string;
    subtotal: string;
    total: string;
    checkout: string;
    item: string;
    price: string;
    qty: string;
    remove: string;
  };
  story: {
    title: string;
    subtitle: string;
    aboutTitle: string;
    aboutText: string;
    visionTitle: string;
    visionText: string;
  };
  order: {
    checkout: string;
    shipping: string;
    firstName: string;
    lastName: string;
    address: string;
    payment: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
    summary: string;
    subtotal: string;
    total: string;
    placeOrder: string;
  };
  auth: {
    welcomeBack: string;
    createAccount: string;
    loginDesc: string;
    signupDesc: string;
    fullName: string;
    email: string;
    password: string;
    signIn: string;
    signUp: string;
    noAccount: string;
    hasAccount: string;
  };
  dashboard: {
    overview: string;
    myOrders: string;
    settings: string;
    signOut: string;
    recentActivity: string;
    viewAll: string;
    totalOrders: string;
    totalSpent: string;
    activeShipments: string;
    orderHistory: string;
    accountSettings: string;
    profileInfo: string;
    saveChanges: string;
    status: {
      delivered: string;
      shipped: string;
      processing: string;
    };
  };
  skills: {
    title: string;
    subtitle: string;
    philosophyTitle: string;
    philosophyDesc: string;
    coreStack: string;
    capabilities: string;
  };
  projects: {
    title: string;
    subtitle: string;
  };
  experience: {
    title: string;
  };
  contact: {
    title1: string;
    title2: string;
    email: string;
    socials: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    msgPlaceholder: string;
    send: string;
    footer: string;
  };
  productDetails: {
    backToShop: string;
    addToCart: string;
    features: string;
    specifications: string;
  };
}
