'use client';

import Link from 'next/link';
import { translations } from '@/lib/translations';
import { Facebook, Linkedin, Youtube, Mail, Phone } from 'lucide-react';

export default function Footer({ lang = 'en' }) {
  const t = translations[lang]?.footer || translations.en.footer;

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Company */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">SL Engineering</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/about`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/quality`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.quality}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/global-supply`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.globalSupply}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Products */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t.products}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/products`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.valves}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/products/check-valves`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.checkValves}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/products/unloading-systems`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.unloadingSystems}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: SEO Pages */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t.seoPages}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${lang}/marine-compressor-valve-manufacturer`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  Marine Valve Manufacturer
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/hamworthy-compressor-valves`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  Hamworthy Valves
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/sperre-compressor-valves`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  Sperre Valves
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{t.contact}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${lang}/contact`} className="text-slate-400 hover:text-blue-400 transition-colors">
                  {t.rfq}
                </Link>
              </li>
              <li>
                <a href="mailto:max@sl-engineering.com" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  max@sl-engineering.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400 text-sm mb-4">{t.address}</p>
          <p className="text-slate-500 text-sm">{t.copyright}</p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link href={`/${lang}/privacy`} className="text-slate-500 hover:text-blue-400 text-sm">
              {t.privacyPolicy}
            </Link>
            <span className="text-slate-600">|</span>
            <Link href={`/${lang}/terms`} className="text-slate-500 hover:text-blue-400 text-sm">
              {t.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}