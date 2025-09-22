import Image from 'next/image';
import Link from 'next/link';
import {
  Coins,
  Gem,
  Swords,
  Shield,
  Gift,
  Server,
  ChevronRight,
} from 'lucide-react';

import { getProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { getImageById } from '@/lib/image-helpers';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const categories = [
  {
    name: 'Coins [LifeSteal]',
    icon: Coins,
    href: '/products?category=pixel-art-kits',
  },
  {
    name: 'Lifesteal Ranks',
    icon: Swords,
    href: '/products?category=ar-figurines',
  },
  {
    name: 'Coins [Classic]',
    icon: Coins,
    href: '/products?category=synthwave-desk-mats',
  },
  {
    name: 'Classic Ranks',
    icon: Shield,
    href: '/products?category=glitch-art-prints',
  },
];

const featuredPackages = [
  {
    id: 'prod-5',
    name: 'GOD Rank',
    price: '29.00 USD',
    coins: '+3600 Coins',
    image: 'product-5-1',
    color: 'hsl(350, 80%, 60%)',
    bgColor: 'hsl(350, 80%, 20%)',
  },
  {
    id: 'prod-2',
    name: '15600 Coins (LIFESTEAL)',
    price: '15.00 USD',
    image: 'product-2-1',
    color: 'hsl(45, 100%, 50%)',
    bgColor: 'hsl(45, 100%, 20%)',
  },
  {
    id: 'prod-6',
    name: 'Deadliest Rank',
    price: '9.99 USD',
    coins: '+1000 Coins',
    image: 'product-6-1',
    color: 'hsl(190, 80%, 60%)',
    bgColor: 'hsl(190, 80%, 20%)',
  },
  {
    id: 'prod-1',
    name: 'Supreme Rank',
    price: '22.00 USD',
    coins: '+1200 Coins',
    image: 'product-1-1',
    color: 'hsl(190, 80%, 60%)',
    bgColor: 'hsl(190, 80%, 20%)',
  },
  {
    id: 'prod-4',
    name: '15600 Coins (CLASSIC)',
    price: '15.00 USD',
    image: 'product-4-1',
    color: 'hsl(45, 100%, 50%)',
    bgColor: 'hsl(45, 100%, 20%)',
  },
];

export default async function HomePage() {
  const heroImage = getImageById('hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-64 flex items-center justify-center text-center text-white px-4">
        <Image
          src="https://picsum.photos/seed/mc-header/1200/300"
          alt="Minecraft server banner"
          fill
          className="object-cover"
          priority
          data-ai-hint="minecraft castle"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <Image
            src="https://firemc.fun/img/logo-2.png"
            alt="FireMC Logo"
            width={300}
            height={100}
            className="object-contain"
          />
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="col-span-1">
            <Card className="bg-card/80">
              <CardHeader>
                <CardTitle className="text-primary text-sm font-bold tracking-widest">
                  SELECT A CATEGORY
                </CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className="flex items-center gap-3 p-3 rounded-md text-foreground hover:bg-secondary transition-colors font-semibold"
                    >
                      <cat.icon className="h-6 w-6 text-primary" />
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="col-span-1 md:col-span-3">
            <section className="mb-8">
              <h2 className="text-primary font-bold tracking-widest text-sm mb-2">
                FEATURED PACKAGES
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {featuredPackages.map((pkg) => {
                  const image = getImageById(pkg.image);
                  return (
                    <Link key={pkg.id} href={`/products/${pkg.id}`} className="block group">
                      <Card
                        className="bg-card/50 border-2 transition-all group-hover:border-primary/80"
                        style={{ borderColor: pkg.color }}
                      >
                        <div
                          className="flex items-center gap-4 p-4"
                          style={{
                            background: `linear-gradient(to right, ${pkg.bgColor} 0%, transparent 100%)`,
                          }}
                        >
                          <Image
                            src={image.imageUrl}
                            alt={pkg.name}
                            width={64}
                            height={64}
                            className="rounded-md"
                            data-ai-hint="minecraft character"
                          />
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-white">
                              {pkg.name}
                            </h3>
                            {pkg.coins && (
                              <p className="text-sm" style={{ color: pkg.color }}>
                                {pkg.coins}
                              </p>
                            )}
                          </div>
                          <p className="font-bold text-lg text-white">
                            {pkg.price}
                          </p>
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className="space-y-6 text-muted-foreground text-sm">
                <div>
                    <h3 className="font-bold text-primary tracking-wider mb-2">WELCOME TO THE OFFICIAL FIREMC STORE</h3>
                    <p>FireMC is a free-to-play Public Minecraft Server. Items can be purchased here to enhance gameplay and grant the player various special perks.</p>
                    <p>To begin, please select a category from the sidebar.</p>
                </div>
                 <div>
                    <h3 className="font-bold text-primary tracking-wider mb-2">SUPPORT</h3>
                    <p>Need any questions answered before checkout? Waited more than 20 minutes but your package still has not arrived? Ask the community/staff on Discord, or for payment support, submit a support ticket on our Discord Server. You can also contact us on our Public Contact Email: contactfiremc@gmail.com</p>
                </div>
                 <div>
                    <h3 className="font-bold text-primary tracking-wider mb-2">REFUND POLICY</h3>
                    <p>All payments are final and non-refundable. Attempting a chargeback or opening a PayPal dispute will result in permanent and irreversible banishment from all of our servers, and other minecraft stores. Payments are taken and secured by Tebex, a world leader in online gaming transactions.</p>
                </div>
            </section>
            
            <section className="mt-8">
                <Card className="bg-card/80">
                    <CardHeader>
                        <CardTitle className="text-primary text-sm font-bold tracking-widest flex items-center gap-2"><Gift className="h-5 w-5" /> GIFTCARD BALANCE</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2">
                            <Input placeholder="Card Number" className="bg-background/50 border-secondary" />
                            <Button variant="outline" className="bg-green-600 hover:bg-green-700 text-white border-green-500">Check</Button>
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
