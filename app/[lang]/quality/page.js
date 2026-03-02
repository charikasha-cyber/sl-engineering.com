'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Target, CheckCircle2, Settings, Gauge } from 'lucide-react';

export default function QualityPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const qualityProcesses = [
    {
      title: lang === 'de' ? 'CNC-Präzisionsbearbeitung' : 'CNC Precision Machining',
      description: lang === 'de'
        ? 'Fortschrittliche CNC-Bearbeitung gewährleistet mikrometerpräzise Toleranzen für jede Komponente.'
        : 'Advanced CNC machining ensures micrometer-level tolerances for every component.',
      icon: Settings,
      image: 'https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=800&q=80'
    },
    {
      title: lang === 'de' ? 'Druckprüfung' : 'Pressure Testing',
      description: lang === 'de'
        ? 'Jedes Ventil wird rigoros unter simulierten Betriebsbedingungen getestet.'
        : 'Every valve is rigorously tested under simulated operating conditions.',
      icon: Gauge,
      image: 'https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=800&q=80'
    },
    {
      title: lang === 'de' ? 'Härteprüfung' : 'Hardness Testing',
      description: lang === 'de'
        ? 'Materialhärteprüfung gewährleistet Haltbarkeit und lange Lebensdauer.'
        : 'Material hardness testing ensures durability and longevity.',
      icon: Target,
      image: 'https://images.unsplash.com/photo-1606206886378-e49a19ad0933?w=800&q=80'
    },
    {
      title: lang === 'de' ? 'Endqualitätskontrolle' : 'Final Quality Control',
      description: lang === 'de'
        ? 'Umfassende Inspektion vor dem Versand an Kunden weltweit.'
        : 'Comprehensive inspection before shipment to customers worldwide.',
      icon: CheckCircle2,
      image: 'https://images.unsplash.com/photo-1647872903111-1b02d881df5c?w=800&q=80'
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
              {lang === 'de' ? 'Qualität & Prüfung' : 'Quality & Testing'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de'
                ? 'Strenge Qualitätsmaßnahmen in jeder Produktionsphase'
                : 'Rigorous quality measures at every stage of production'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ISO Certification */}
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
                {lang === 'de' ? 'ISO 9001:2015 Zertifiziert' : 'ISO 9001:2015 Certified'}
              </h2>
              <p className="text-slate-300 text-lg mb-4 leading-relaxed">
                {lang === 'de'
                  ? 'Unsere ISO 9001:2015-Zertifizierung bestätigt unser Engagement für Qualitätsmanagementsysteme, die gleichbleibende Produkte und Dienstleistungen gewährleisten, die den Kundenanforderungen und regulatorischen Anforderungen entsprechen.'
                  : 'Our ISO 9001:2015 certification validates our commitment to quality management systems that ensure consistent products and services meet customer and regulatory requirements.'}
              </p>
              <p className="text-slate-400">
                {lang === 'de'
                  ? 'Jeder Prozess, vom Rohmaterial bis zur endgültigen Lieferung, wird sorgfältig dokumentiert und kontrolliert.'
                  : 'Every process, from raw material to final delivery, is carefully documented and controlled.'}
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
                src="https://images.unsplash.com/photo-1717386255785-59c670564341?w=800&q=80"
                alt="ISO Certified Facility"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Processes */}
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
              {lang === 'de' ? 'Unser Qualitätsprozess' : 'Our Quality Process'}
            </h2>
          </motion.div>

          <div className="space-y-12">
            {qualityProcesses.map((process, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardContent className="p-8">
                      <process.icon className="w-12 h-12 text-blue-400 mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-4">{process.title}</h3>
                      <p className="text-slate-300 text-lg">{process.description}</p>
                    </CardContent>
                  </Card>
                </div>
                <div className={`relative h-64 rounded-lg overflow-hidden ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                  <Image
                    src={process.image}
                    alt={process.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {lang === 'de' ? 'Unser Qualitätsversprechen' : 'Our Quality Commitment'}
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              {lang === 'de'
                ? 'Bei SL Engineering geht Qualität über die Produktspezifikationen hinaus. Es geht um Zuverlässigkeit, Haltbarkeit und die Sicherheit Ihrer Operationen. Jedes Produkt, das unsere Anlage verlässt, repräsentiert unser Engagement für Exzellenz und unseren Ruf für zuverlässige Leistung in anspruchsvollen maritimen Umgebungen.'
                : 'At SL Engineering, quality goes beyond product specifications. It\'s about reliability, durability, and the safety of your operations. Every product that leaves our facility represents our commitment to excellence and our reputation for dependable performance in demanding marine environments.'}
            </p>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}