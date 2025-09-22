import { getCategories } from '@/lib/data';
import { CategoryCard } from '@/components/category-card';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories | TrendMC Store',
  description: 'Browse all product categories at TrendMC Store.',
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center gap-2 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">All Categories</h1>
        <p className="text-muted-foreground max-w-lg">
          Discover our curated collections and find the perfect creative tools and accessories.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
