import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import { Product, Category, Review } from './types';

// Categories are still local for now
const categories: Category[] = [
    {
      id: 'ranks',
      name: 'Ranks',
      description: 'Purchase ranks to gain special perks and abilities on the server.',
      image: 'cat-1',
    },
    {
      id: 'keys',
      name: 'Keys',
      description: 'Buy keys to unlock rare and exclusive loot from in-game crates.',
      image: 'cat-2',
    },
    {
      id: 'cosmetics',
      name: 'Cosmetics',
      description: 'Customize your appearance with unique hats, pets, and effects.',
      image: 'cat-3',
    },
    {
      id: 'boosters',
      name: 'Boosters',
      description: 'Activate personal or global boosters for XP, money, and more.',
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
