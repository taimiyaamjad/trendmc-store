export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: string;
  images: string[];
  reviews: Review[];
  createdAt?: {
    seconds: number;
    nanoseconds: number;
  };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}
