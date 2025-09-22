import Link from 'next/link';
import { Logo } from '@/components/logo';

const footerLinks = [
  { href: '/support', label: 'Support' },
  { href: '/refund-policy', label: 'Refund Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TrendMC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
