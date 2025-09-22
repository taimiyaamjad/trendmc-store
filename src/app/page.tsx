'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Coins,
  Swords,
  Shield,
  Gift,
} from 'lucide-react';
import { motion } from 'framer-motion';

import { getProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { getImageById } from '@/lib/image-helpers';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/logo';
import { useEffect, useState } from 'react';
import { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const categories = [
  {
    name: 'Pixel Art Kits',
    icon: Coins,
    href: '/products?category=pixel-art-kits',
  },
  {
    name: 'AR Figurines',
    icon: Swords,
    href: '/products?category=ar-figurines',
  },
  {
    name: 'Synthwave Desk Mats',
    icon: Coins,
    href: '/products?category=synthwave-desk-mats',
  },
  {
    name: 'Glitch Art Prints',
    icon: Shield,
    href: '/products?category=glitch-art-prints',
  },
];

export default function HomePage() {
  const heroImage = getImageById('hero-1');
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const allProducts = await getProducts();
      // Select a few products to be "featured". For now, just take the first 4.
      setFeaturedProducts(allProducts.slice(0, 4));
      setIsLoading(false);
    }
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-96 flex items-center justify-center text-center text-white px-4">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center gap-4"
        >
          <Logo className="text-6xl" />
          <p className="text-xl text-muted-foreground max-w-2xl">
            Discover the latest trends in creative tech, generative art, and digital craftsmanship.
          </p>
          <div className="flex gap-4 mt-4">
            <Button asChild size="lg">
              <Link href="/products">Explore Products</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/categories">Browse Categories</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="col-span-1">
            <Card className="bg-card/80 sticky top-24">
              <CardHeader>
                <CardTitle className="text-primary text-sm font-bold tracking-widest uppercase">
                  Shop by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="flex flex-col gap-2">
                  {categories.map((cat, i) => (
                     <motion.div
                      key={cat.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                     >
                      <Link
                        href={cat.href}
                        className="flex items-center gap-3 p-3 rounded-md text-foreground hover:bg-secondary transition-colors font-semibold"
                      >
                        <cat.icon className="h-6 w-6 text-primary" />
                        <span>{cat.name}</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="col-span-1 md:col-span-3">
            <section className="mb-12">
              <h2 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">
                Featured Products
              </h2>
              {isLoading ? (
                <div className="grid grid-cols-1 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-6 p-4 rounded-lg bg-card/50">
                      <Skeleton className="h-20 w-20 rounded-md" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : featuredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {featuredProducts.map((product, i) => {
                    const image = getImageById(product.images[0]);
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                      >
                        <Link href={`/products/${product.id}`} className="block group">
                          <Card
                            className="bg-card/50 border-2 border-transparent transition-all group-hover:border-primary/80 group-hover:scale-[1.02]"
                          >
                            <div
                              className="flex items-center gap-6 p-4"
                            >
                              <Image
                                src={image.imageUrl}
                                alt={product.name}
                                width={80}
                                height={80}
                                className="rounded-md"
                                data-ai-hint={image.imageHint}
                              />
                              <div className="flex-1">
                                <h3 className="font-bold text-lg text-white">
                                  {product.name}
                                </h3>
                              </div>
                              <p className="font-bold text-xl text-white">
                                ${product.price.toFixed(2)}
                              </p>
                            </div>
                          </Card>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 border rounded-lg bg-card/50 text-center text-muted-foreground">
                  No featured products yet. Add some in the admin panel!
                </div>
              )}
            </section>

            <section className="space-y-8 text-muted-foreground">
                <div className="p-6 border rounded-lg bg-card/50">
                    <h3 className="font-bold text-primary tracking-wider mb-2">WELCOME TO THE OFFICIAL TrendMC STORE</h3>
                    <p>TrendMC is your destination for cutting-edge creative tools and digital art. Items can be purchased here to enhance your creative workflow and inspire your next project.</p>
                    <p className="mt-2">To begin, please select a category from the sidebar or explore our featured products.</p>
                </div>
                 <div className="p-6 border rounded-lg bg-card/50">
                    <h3 className="font-bold text-primary tracking-wider mb-2">SUPPORT</h3>
                    <p>Need any questions answered before checkout? Our team is here to help. Visit our <Link href="/support" className="text-primary hover:underline">Support Page</Link> for FAQs and contact information. For payment support, submit a support ticket via our support email.</p>
                </div>
                 <div className="p-6 border rounded-lg bg-card/50">
                    <h3 className="font-bold text-primary tracking-wider mb-2">REFUND POLICY</h3>
                    <p>All payments are final and non-refundable for digital goods. For physical products, please refer to our <Link href="/refund-policy" className="text-primary hover:underline">Refund Policy</Link>. Attempting a chargeback will result in a permanent ban from our store.</p>
                </div>
            </section>
            
            <section className="mt-12">
                <Card className="bg-card/80">
                    <CardHeader>
                        <CardTitle className="text-primary text-sm font-bold tracking-widest uppercase flex items-center gap-2"><Gift className="h-5 w-5" /> Giftcard Balance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2">
                            <Input placeholder="Enter Gift Card Code" className="bg-background/50 border-secondary" />
                            <Button>Check Balance</Button>
                        </div>
                    </CardContent>
                </Card>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
