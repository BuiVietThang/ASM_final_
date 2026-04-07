export interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  image: string;
  beds: number;
  baths: number;
  area: string;
  sqft: number;
  type: string;
  status: string;
  tag: string;
  category: string;
  featured?: boolean;
  description?: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  readTime: string;
  date: string;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  avatar?: string;
  created_at?: string;
}

export interface CartItem extends Property {}

export interface WishlistItem extends Property {}
