'use client';

import Link from 'next/link';
import Image from 'next/image';
import { translations } from '@/lib/translations';
import { Facebook, Linkedin, Youtube, Mail, Phone } from 'lucide-react';

export default function Footer({ lang = 'en' }) {
  const t = translations[lang]?.footer || translations.en.footer;

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Company */}
          <div>
            <div className="relative w-40 h-10 mb-4">
              <Image
                src="https://sl-engineering.com/src/img/SL%20Engineering.png"
                alt="SL Engineering"
                fill
                className="object-contain"
              />
            </div>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/about`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/quality`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.quality}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/global-supply`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.globalSupply}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Products */}
          <div>
            <h3 className="text-gray-900 font-bold text-lg mb-4">{t.products}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/products`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.valves}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/products/check-valves`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.checkValves}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/products/unloading-systems`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.unloadingSystems}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: SEO Pages */}
          <div>
            <h3 className="text-gray-900 font-bold text-lg mb-4">{t.seoPages}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${lang}/marine-compressor-valve-manufacturer`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  Marine Valve Manufacturer
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/hamworthy-compressor-valves`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  Hamworthy Valves
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/sperre-compressor-valves`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  Sperre Valves
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-gray-900 font-bold text-lg mb-4">{t.contact}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/contact`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t.rfq}
                </Link>
              </li>
              <li>
                <a href="mailto:max@sl-engineering.com" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  max@sl-engineering.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-blue-100 hover:bg-blue-600 text-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-100 hover:bg-blue-600 text-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-blue-100 hover:bg-blue-600 text-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm mb-4">{t.address}</p>
          <p className="text-gray-500 text-sm">{t.copyright}</p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link href={`/${lang}/privacy`} className="text-gray-500 hover:text-blue-600 text-sm">
              {t.privacyPolicy}
            </Link>
            <span className="text-gray-300">|</span>
            <Link href={`/${lang}/terms`} className="text-gray-500 hover:text-blue-600 text-sm">
              {t.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}