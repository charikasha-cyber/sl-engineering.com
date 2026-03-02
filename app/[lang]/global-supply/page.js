'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Globe, Ship, Package, Clock, ArrowRight } from 'lucide-react';

export default function GlobalSupplyPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const capabilities = [
    {
      title: lang === 'de' ? 'Weltweite Reichweite' : 'Worldwide Reach',
      description: lang === 'de'
        ? 'Lieferung in über 50 Länder weltweit mit etablierten Logistiknetzwerken.'
        : 'Delivering to over 50 countries worldwide with established logistics networks.',
      icon: Globe
    },
    {
      title: lang === 'de' ? 'Sichere Verpackung' : 'Secure Packaging',
      description: lang === 'de'
        ? 'Fachmännische Verpackung gewährleistet sichere Lieferung unter allen Bedingungen.'
        : 'Expert packaging ensures safe delivery under all conditions.',
      icon: Package
    },
    {
      title: lang === 'de' ? 'Pünktliche Lieferung' : 'On-Time Delivery',
      description: lang === 'de'
        ? 'Zuverlässige Lieferzeitpläne mit Echtzeitverfolgung.'
        : 'Reliable delivery timelines with real-time tracking.',
      icon: Clock
    },
    {
      title: lang === 'de' ? 'Hafenlogistik' : 'Port Logistics',
      description: lang === 'de'
        ? 'Spezialisiert auf direkte Lieferungen an Häfen weltweit.'
        : 'Specialized in direct deliveries to ports worldwide.',
      icon: Ship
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
              {lang === 'de' ? 'Globale Lieferung' : 'Global Supply'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de'
                ? 'Zuverlässige Logistik und pünktliche Lieferung weltweit'
                : 'Reliable logistics and on-time delivery worldwide'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* World Map Visual */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="relative h-96 md:h-[500px] rounded-lg overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1598194501777-edbff942e501?w=1400&q=80"
              alt="Global Supply Network"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {lang === 'de' ? '50+ Länder bedient' : '50+ Countries Served'}
              </h2>
              <p className="text-slate-300 text-lg">
                {lang === 'de'
                  ? 'Mit vertrauenswürdigen Logistikpartnern weltweit'
                  : 'With trusted logistics partners worldwide'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              {lang === 'de' ? 'Unsere Lieferfähigkeiten' : 'Our Supply Capabilities'}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 h-full">
                  <CardContent className="p-8 text-center">
                    <capability.icon className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-3">{capability.title}</h3>
                    <p className="text-slate-300">{capability.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Documentation */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                {lang === 'de' ? 'Exportdokumentation' : 'Export Documentation'}
              </h2>
              <p className="text-slate-300 text-lg mb-4 leading-relaxed">
                {lang === 'de'
                  ? 'Wir verarbeiten alle erforderlichen Exportdokumente, einschließlich Ursprungszeugnissen, Packlisten und Handelsrechnungen, um reibungslose Zollabwicklung zu gewährleisten.'
                  : 'We handle all necessary export documentation including certificates of origin, packing lists, and commercial invoices to ensure smooth customs clearance.'}
              </p>
              <p className="text-slate-400">
                {lang === 'de'
                  ? 'Unser erfahrenes Team unterstützt Sie bei allen logistischen Anforderungen.'
                  : 'Our experienced team supports you with all logistical requirements.'}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="relative h-96 rounded-lg overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1587149185211-28a2ef4c9a10?w=800&q=80"
                alt="Export Documentation"
                fill
                className="object-cover"
              />
            </motion.div>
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
              {lang === 'de' ? 'Händler werden' : 'Become a Distributor'}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Erkunden Sie Partnerschaftsmöglichkeiten und werden Sie Teil unseres globalen Vertriebsnetzwerks.'
                : 'Explore partnership opportunities and become part of our global distribution network.'}
            </p>
            <Link href={`/${lang}/distributor`}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg">
                {lang === 'de' ? 'Mehr erfahren' : 'Learn More'}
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