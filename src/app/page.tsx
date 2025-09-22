import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { getCategories, getProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { CategoryCard } from '@/components/category-card';
import { getImageById } from '@/lib/image-helpers';

export default async function HomePage() {
  const featuredProducts = (await getProducts()).slice(0, 4);
  const categories = await getCategories();
  const heroImage = getImageById('hero-1');

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white px-4">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter">
            Create. Innovate. Inspire.
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-primary-foreground/80">
            Discover unique and creative items for the modern creator. Unleash your potential with TrendMC.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/products">
              Explore Products <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Featured Products</h2>
          <p className="text-muted-foreground max-w-lg">
            Handpicked items that are currently making waves in the creative community.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 mb-16 md:mb-24">
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Shop by Category</h2>
          <p className="text-muted-foreground max-w-lg">
            Find exactly what you're looking for by browsing our curated collections.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
