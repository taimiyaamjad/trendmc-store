'use client'

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Product } from '@/lib/types';
import { getImageById } from '@/lib/image-helpers';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = getImageById(product.images[0]);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
    >
      <Card className="h-full overflow-hidden flex flex-col">
        <Link href={`/products/${product.id}`} className="block">
          <CardHeader className="p-0">
            <div className="aspect-square relative w-full">
              <Image
                src={primaryImage.imageUrl}
                alt={primaryImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={primaryImage.imageHint}
              />
            </div>
          </CardHeader>
        </Link>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-headline mb-1">
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
          </CardTitle>
          <CardDescription>{product.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <p className="text-lg font-semibold text-primary">
            ${product.price.toFixed(2)}
          </p>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
