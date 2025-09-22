'use client'

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Category } from '@/lib/types';
import { getImageById } from '@/lib/image-helpers';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const image = getImageById(category.image);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
      className="h-full"
    >
      <Link href={`/products?category=${category.id}`} className="block h-full">
        <Card className="h-full overflow-hidden group">
          <CardHeader className="p-0 relative h-48">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-black/40" />
          </CardHeader>
          <CardContent className="p-4 absolute bottom-0">
            <CardTitle className="text-lg font-headline text-white group-hover:text-primary transition-colors">
              {category.name}
            </CardTitle>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
