'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ProductsPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const products = [
    {
      title: lang === 'de' ? 'Automatische Saugventile' : 'Automatic Suction Valves',
      description: lang === 'de'
        ? 'Hocheffiziente automatische Saugventile für Marine-Kompressoren, entwickelt für zuverlässigen Betrieb unter extremen Bedingungen.'
        : 'High-efficiency automatic suction valves for marine compressors, designed for reliable operation under extreme conditions.',
      features: lang === 'de'
        ? ['Höchste Durchflussrate', 'Minimale Druckverluste', 'Lange Lebensdauer', 'Einfache Installation']
        : ['Maximum flow rate', 'Minimal pressure drop', 'Extended service life', 'Easy installation'],
      image: 'https://images.unsplash.com/photo-1606206886378-e49a19ad0933?w=600&q=80',
      link: '/products/suction-valves'
    },
    {
      title: lang === 'de' ? 'Druckventile' : 'Delivery Valves',
      description: lang === 'de'
        ? 'Robuste Druckventile, die optimale Kompressorleistung und Effizienz gewährleisten.'
        : 'Robust delivery valves ensuring optimal compressor performance and efficiency.',
      features: lang === 'de'
        ? ['Hochdruck-Beständigkeit', 'Präzisionsfertigung', 'Korrosionsbeständig', 'Vibrationsresistent']
        : ['High-pressure resistance', 'Precision-engineered', 'Corrosion-resistant', 'Vibration-proof'],
      image: 'https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=600&q=80',
      link: '/products/delivery-valves'
    },
    {
      title: lang === 'de' ? 'Konzentrische Ventile' : 'Concentric Valves',
      description: lang === 'de'
        ? 'Präzisions-konzentrische Ventile für verschiedene Anwendungen, konstruiert für Haltbarkeit.'
        : 'Precision concentric valves for various applications, engineered for durability.',
      features: lang === 'de'
        ? ['Präzise Zentrierung', 'Gleichmäßiger Verschleiß', 'Temperaturstabil', 'Niedrige Wartung']
        : ['Precise alignment', 'Uniform wear', 'Temperature stable', 'Low maintenance'],
      image: 'https://images.unsplash.com/photo-1647872903111-1b02d881df5c?w=600&q=80',
      link: '/products/concentric-valves'
    },
    {
      title: lang === 'de' ? 'Zungenventile' : 'Reed Valves',
      description: lang === 'de'
        ? 'Hochwertige Zungenventile für effiziente Kompressor-Operationen.'
        : 'High-quality reed valves for efficient compressor operations.',
      features: lang === 'de'
        ? ['Schnelle Reaktion', 'Energieeffizient', 'Kompaktes Design', 'Zuverlässige Leistung']
        : ['Fast response', 'Energy efficient', 'Compact design', 'Reliable performance'],
      image: 'https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=600&q=80',
      link: '/products/reed-valves'
    },
    {
      title: lang === 'de' ? 'Rückschlagventile' : 'Check Valves',
      description: lang === 'de'
        ? 'Zuverlässige Rückschlagventile zur Verhinderung von Rückströmung in Kompressorsystemen.'
        : 'Reliable check valves preventing backflow in compressor systems.',
      features: lang === 'de'
        ? ['Sofortige Schließung', 'Leckfrei', 'Langlebig', 'Wartungsarm']
        : ['Instant closure', 'Leak-proof', 'Long-lasting', 'Low maintenance'],
      image: 'https://images.unsplash.com/photo-1717386255785-59c670564341?w=600&q=80',
      link: '/products/check-valves'
    },
    {
      title: lang === 'de' ? 'Entlastungssysteme' : 'Unloading Systems',
      description: lang === 'de'
        ? 'Fortschrittliche Entlastungssysteme für effiziente Kompressorsteuerung.'
        : 'Advanced unloading systems for efficient compressor control.',
      features: lang === 'de'
        ? ['Automatische Steuerung', 'Energieeinsparung', 'Druckregulierung', 'System-Schutz']
        : ['Automatic control', 'Energy saving', 'Pressure regulation', 'System protection'],
      image: 'https://images.unsplash.com/photo-1598194501777-edbff942e501?w=600&q=80',
      link: '/products/unloading-systems'
    }
  ];

  const compatibleBrands = [
    {
      name: 'Hamworthy',
      description: lang === 'de'
        ? 'Vollständig kompatibel mit Hamworthy-Luftkompressoren'
        : 'Fully compatible with Hamworthy air compressors'
    },
    {
      name: 'Hatlapa',
      description: lang === 'de'
        ? 'Präzisionsgefertigt für Hatlapa-Kompressoren'
        : 'Precision-engineered for Hatlapa compressors'
    },
    {
      name: 'Sperre',
      description: lang === 'de'
        ? 'Optimiert für Sperre-Kompressor-Systeme'
        : 'Optimized for Sperre compressor systems'
    },
    {
      name: 'Tanabe',
      description: lang === 'de'
        ? 'Entwickelt für Tanabe-Marine-Kompressoren'
        : 'Designed for Tanabe marine compressors'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Header lang={lang} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {lang === 'de' ? 'Marine Kompressor Ersatzteile' : 'Marine Compressor Replacement Parts'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de'
                ? 'Präzisionsgefertigte Ventile und Komponenten für zuverlässige Marine-Kompressor-Operationen'
                : 'Precision-engineered valves and components for reliable marine compressor operations'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-white text-xl">{product.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-slate-300 mb-4">{product.description}</p>
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start text-slate-400 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/${lang}${product.link}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        {lang === 'de' ? 'Details anzeigen' : 'View Details'}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compatible Brands */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              {lang === 'de' ? 'Kompatible Kompressormarken' : 'Compatible Compressor Brands'}
            </h2>
            <p className="text-slate-300 text-lg">
              {lang === 'de'
                ? 'Unsere Ersatzteile sind kompatibel mit großen Marine-Kompressormarken'
                : 'Our replacement parts are compatible with major marine compressor brands'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {compatibleBrands.map((brand, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-all h-full">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">{brand.name}</h3>
                    <p className="text-slate-400 text-sm">{brand.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {lang === 'de' ? 'Benötigen Sie ein Angebot?' : 'Need a Quote?'}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Kontaktieren Sie uns mit Ihren spezifischen Anforderungen und erhalten Sie ein maßgeschneidertes Angebot.'
                : 'Contact us with your specific requirements and get a tailored quote.'}
            </p>
            <Link href={`/${lang}/contact`}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg">
                {lang === 'de' ? 'Angebot anfordern' : 'Request Quote'}
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}