import { Product, Category } from './types';

const categories: Category[] = [
  {
    id: 'pixel-art-kits',
    name: 'Pixel Art Kits',
    description: 'Create your own 8-bit masterpieces with our all-in-one kits.',
    image: 'cat-1',
  },
  {
    id: 'synthwave-desk-mats',
    name: 'Synthwave Desk Mats',
    description: 'Ride the retro-futuristic wave with our vibrant desk mats.',
    image: 'cat-2',
  },
  {
    id: 'ar-figurines',
    name: 'AR Figurines',
    description: 'Bring digital characters to life right on your desk.',
    image: 'cat-3',
  },
  {
    id: 'glitch-art-prints',
    name: 'Glitch Art Prints',
    description: 'Decorate your space with the beauty of digital imperfections.',
    image: 'cat-4',
  },
];

const products: Product[] = [
  {
    id: 'prod-1',
    name: '8-Bit Hero DIY Kit',
    description: 'Build your favorite video game hero from scratch.',
    longDescription:
      'Unleash your creativity with the 8-Bit Hero DIY Kit. This all-inclusive set provides you with hundreds of magnetic pixel blocks to construct iconic characters or design your very own. Perfect for hobbyists and a great gift for retro gaming fans.',
    price: 39.99,
    category: 'pixel-art-kits',
    images: ['product-1-1', 'product-1-2'],
    reviews: [
      { id: 1, author: 'GamerX', rating: 5, comment: 'So much fun! It looks great on my shelf.', date: '2023-05-12' },
      { id: 2, author: 'CraftyDeb', rating: 4, comment: 'A bit challenging but the result is worth it.', date: '2023-06-20' },
    ],
  },
  {
    id: 'prod-2',
    name: 'Pixelated World Builder',
    description: 'A massive set of blocks to create entire landscapes.',
    longDescription:
      "Why stop at characters? The Pixelated World Builder gives you thousands of blocks in various colors and textures to build entire worlds. From lush forests to sprawling cities, the only limit is your imagination. Includes a baseplate and design guide.",
    price: 89.99,
    category: 'pixel-art-kits',
    images: ['product-2-1', 'product-2-2'],
    reviews: [],
  },
  {
    id: 'prod-3',
    name: 'Neon Sunset Desk Mat',
    description: 'A vibrant retro-futuristic landscape for your workspace.',
    longDescription:
      'Transform your desk into a synthwave dreamscape. The Neon Sunset Desk Mat features a high-quality print of a retro-futuristic sun setting over a grid landscape. Its smooth surface is perfect for gaming or work, and the stitched edges ensure durability.',
    price: 29.99,
    category: 'synthwave-desk-mats',
    images: ['product-3-1', 'product-3-2'],
    reviews: [
      { id: 1, author: 'SynthFan', rating: 5, comment: 'The colors are amazing, and it feels premium.', date: '2023-08-01' },
    ],
  },
  {
    id: 'prod-4',
    name: 'Cyber Cityscape Desk Mat',
    description: 'Work from the heart of a neon-drenched metropolis.',
    longDescription:
      "Immerse yourself in a futuristic metropolis with this stunning desk mat. The Cyber Cityscape design is packed with detail, from flying vehicles to towering skyscrapers. The extra-large size provides ample space for your keyboard and mouse.",
    price: 34.99,
    category: 'synthwave-desk-mats',
    images: ['product-4-1', 'product-4-2'],
    reviews: [
      { id: 1, author: 'TechieTom', rating: 5, comment: 'Awesome design and great quality.', date: '2023-07-15' },
      { id: 2, author: 'JaneD', rating: 4, comment: 'Really big, make sure you have the desk space!', date: '2023-07-22' },
    ],
  },
  {
    id: 'prod-5',
    name: 'Holo-Dragon AR Figurine',
    description: 'A majestic dragon that comes to life with AR.',
    longDescription:
      "This is more than just a figurine. Point your smartphone at the Holo-Dragon and watch it come to life through augmented reality. See it fly around your room, breathe fire, and react to your touch. A true centerpiece for any collector.",
    price: 79.99,
    category: 'ar-figurines',
    images: ['product-5-1', 'product-5-2'],
    reviews: [
      { id: 1, author: 'AR_Wizard', rating: 5, comment: 'The future is now! This is incredible.', date: '2023-09-10' },
    ],
  },
  {
    id: 'prod-6',
    name: 'Mech Companion AR Bot',
    description: 'Your own personal robot sidekick, powered by AR.',
    longDescription:
      "Meet your new desk buddy. The Mech Companion AR Bot is a detailed figurine that becomes an interactive character with our dedicated app. Play games, give it commands, and watch it explore its surroundings on your desk.",
    price: 64.99,
    category: 'ar-figurines',
    images: ['product-6-1', 'product-6-2'],
    reviews: [],
  },
  {
    id: 'prod-7',
    name: 'Corrupted Profile Glitch Print',
    description: 'A striking piece of digital art for your wall.',
    longDescription:
      'This high-quality giclée print captures the chaotic beauty of a corrupted digital profile. A perfect conversation starter, this piece of glitch art adds a modern, tech-inspired touch to any room. Printed on archival paper.',
    price: 49.99,
    category: 'glitch-art-prints',
    images: ['product-7-1', 'product-7-2'],
    reviews: [
      { id: 1, author: 'ArtLover', rating: 5, comment: 'Even better in person. The colors just pop.', date: '2023-03-25' },
    ],
  },
  {
    id: 'prod-8',
    name: 'Datastream Abstract Print',
    description: 'An abstract representation of flowing data.',
    longDescription:
      "A mesmerizing and complex piece that visualizes a stream of digital data. The Datastream Abstract Print uses distorted patterns and vibrant colors to create a sense of movement and energy. Ideal for offices or modern living spaces.",
    price: 45.99,
    category: 'glitch-art-prints',
    images: ['product-8-1', 'product-8-2'],
    reviews: [],
  },
];

export async function getProducts(options?: { category?: string }): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredProducts = products;
      if (options?.category) {
        filteredProducts = products.filter(p => p.category === options.category);
      }
      resolve(filteredProducts);
    }, 500); // Simulate network delay
  });
}

export async function getProductById(id: string): Promise<Product | undefined> {
    return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(p => p.id === id));
    }, 300);
  });
}


export async function getCategories(): Promise<Category[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories);
    }, 200);
  });
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
    return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories.find(c => c.id === id));
    }, 200);
  });
}
