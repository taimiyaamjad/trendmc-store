import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

const imageMap = new Map<string, ImagePlaceholder>(
  placeholderImages.map(img => [img.id, img])
);

const fallbackImage: ImagePlaceholder = {
    id: 'fallback',
    description: 'A placeholder image',
    imageUrl: 'https://picsum.photos/seed/fallback/600/400',
    imageHint: 'placeholder'
}

export function getImageById(id: string): ImagePlaceholder {
  return imageMap.get(id) || fallbackImage;
}
