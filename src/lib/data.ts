import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import { Product, Category, Review } from './types';

// Categories are still local for now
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

export async function getProducts(options?: { category?: string }): Promise<Product[]> {
    const productsCol = collection(db, 'products');
    let q = query(productsCol);
    if (options?.category) {
        q = query(productsCol, where('category', '==', options.category));
    }
    const productSnapshot = await getDocs(q);
    const productList = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    return productList;
}

export async function getProductById(id: string): Promise<Product | undefined> {
    if (!id) return undefined;
    const productDocRef = doc(db, 'products', id);
    const productSnap = await getDoc(productDocRef);
    if (productSnap.exists()) {
        return { id: productSnap.id, ...productSnap.data() } as Product;
    }
    return undefined;
}

export async function addProduct(product: Omit<Product, 'id' | 'reviews' | 'createdAt'>): Promise<string> {
    const productsCol = collection(db, 'products');
    const newProduct = { 
        ...product, 
        longDescription: product.longDescription || '',
        reviews: [],
        createdAt: Timestamp.now() 
    };
    const docRef = await addDoc(productsCol, newProduct);
    return docRef.id;
}

export async function updateProduct(id: string, product: Partial<Omit<Product, 'id' | 'createdAt'>>): Promise<void> {
    const productDoc = doc(db, 'products', id);
    await updateDoc(productDoc, product);
}

export async function deleteProduct(id: string): Promise<void> {
    const productDoc = doc(db, 'products', id);
    await deleteDoc(productDoc);
}

export async function getCategories(): Promise<Category[]> {
  // In a real app, this would fetch from Firestore as well
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories);
    }, 500); // Simulate network delay
  });
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
    // In a real app, this would fetch from Firestore
    return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories.find(c => c.id === id));
    }, 200);
  });
}
