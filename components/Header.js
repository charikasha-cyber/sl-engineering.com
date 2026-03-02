'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { translations } from '@/lib/translations';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header({ lang = 'en' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = translations[lang]?.nav || translations.en.nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLanguage = (newLang) => {
    const currentPath = pathname.replace(/^\/[a-z]{2}/, '');
    localStorage.setItem('preferredLanguage', newLang);
    router.push(`/${newLang}${currentPath}`);
  };

  const navLinks = [
    { href: `/${lang}`, label: t.home },
    { href: `/${lang}/about`, label: t.about },
    { href: `/${lang}/products`, label: t.products },
    { href: `/${lang}/quality`, label: t.quality },
    { href: `/${lang}/global-supply`, label: t.globalSupply },
    { href: `/${lang}/distributor`, label: t.distributor },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-white">
              <span className="text-blue-400">SL</span> Engineering
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-blue-400 transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Language Switcher */}
          <div className="hidden lg:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white hover:text-blue-400">
                  <Globe className="w-4 h-4 mr-2" />
                  {lang.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => switchLanguage('en')}>
                  English (EN)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLanguage('de')}>
                  Deutsch (DE)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href={`/${lang}/contact`}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Request a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 bg-slate-900/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-blue-400 transition-colors px-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-4 border-t border-slate-700">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      switchLanguage('en');
                      setIsMenuOpen(false);
                    }}
                    className="text-white"
                  >
                    EN
                  </Button>
                  <span className="text-slate-500">|</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      switchLanguage('de');
                      setIsMenuOpen(false);
                    }}
                    className="text-white"
                  >
                    DE
                  </Button>
                </div>
              </div>
              <div className="px-4">
                <Link href={`/${lang}/contact`}>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Request a Quote
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}