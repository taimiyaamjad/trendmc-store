import { getProductById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, StarHalf, UserCircle } from 'lucide-react';
import { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import TrackView from './track-view';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductById(params.id);

  if (!product) {
    return {
      title: 'Package Not Found',
    };
  }

  return {
    title: `${product.name} | TrendMC Store`,
    description: product.description,
  };
}

const renderStars = (rating: number) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.push(<Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />);
    } else if (i - 0.5 <= rating) {
      stars.push(<StarHalf key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />);
    } else {
      stars.push(<Star key={i} className="w-5 h-5 text-gray-300" />);
    }
  }
  return stars;
};

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }
  
  const productImages = product.images;

  return (
    <>
      <TrackView productName={product.name} />
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="grid grid-cols-1 gap-4">
            {productImages.map((imgUrl, index) => (
              <div key={index} className="aspect-square relative w-full overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={imgUrl}
                  alt={`${product.name} image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
              <p className="text-2xl font-semibold text-primary">${product.price.toFixed(2)}</p>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
            
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base" asChild>
              <Link href="https://discord.gg/ZzzBTJy8sK" target="_blank" rel="noopener noreferrer">
                Purchase
              </Link>
            </Button>
            
            <Separator />

            <div>
              <h2 className="text-xl font-bold font-headline mb-4">Package Details</h2>
              <p className="text-muted-foreground whitespace-pre-wrap">{product.longDescription}</p>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-bold font-headline mb-4">Customer Reviews</h2>
              <div className="space-y-6">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map(review => (
                    <div key={review.id} className="flex gap-4">
                      <UserCircle className="w-10 h-10 text-muted-foreground" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold">{review.author}</p>
                          <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                        </div>
                        <p className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                        <p className="mt-2 text-sm">{review.comment}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No reviews yet. Be the first to share your thoughts!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
