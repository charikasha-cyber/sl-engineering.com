'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, Factory, Users, Globe, Target } from 'lucide-react';

export default function AboutPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Header lang={lang} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-950"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {lang === 'de' ? 'Über SL Engineering' : 'About SL Engineering'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de' 
                ? '30+ Jahre Exzellenz in der Fertigung von Marine-Kompressorventilen'
                : '30+ Years of Excellence in Marine Compressor Valve Manufacturing'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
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
                {lang === 'de' ? 'Unser Unternehmen' : 'Company Overview'}
              </h2>
              <p className="text-slate-300 text-lg mb-4 leading-relaxed">
                {lang === 'de'
                  ? 'Das 1995 gegründete Unternehmen SL Engineering hat sich zu einem vertrauenswürdigen Namen in der Schiffstechnik entwickelt und ist anerkannt für die Lieferung leistungsstarker, zuverlässiger Kompressorventillösungen an Kunden weltweit.'
                  : 'Established in 1995, SL Engineering Company has grown into a trusted name in the marine engineering industry, recognized for delivering high-performance, reliable compressor valve solutions to clients across the globe.'}
              </p>
              <p className="text-slate-400 mb-6">
                {lang === 'de'
                  ? 'Als ISO 9001:2015 zertifiziertes Unternehmen zeigt sich unser Engagement für Präzision, Innovation und Exzellenz in jedem von uns hergestellten Bauteil. Mit über drei Jahrzehnten Erfahrung sind wir spezialisiert auf Design, Fertigung, Lagerhaltung und Export von Ersatz-Kompressorventilen.'
                  : 'As an ISO 9001:2015 certified company, our commitment to precision, innovation, and excellence is evident in every component we manufacture. With over three decades of experience, we specialize in the design, manufacturing, stocking, and export of replacement compressor valves.'}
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
                alt="Manufacturing Facility"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Production Facility */}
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
              {lang === 'de' ? 'CNC-Präzisionstechnik' : 'CNC Precision Engineering'}
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Unsere hochmoderne Produktionsanlage verwendet fortschrittliche CNC-Maschinen für präzise Fertigung und gleichbleibende Qualität.'
                : 'Our state-of-the-art production facility uses advanced CNC machinery for precision manufacturing and consistent quality.'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Factory,
                title: lang === 'de' ? 'Moderne Fertigung' : 'Modern Manufacturing',
                description: lang === 'de' 
                  ? 'Hochmoderne NC- und CNC-Maschinen für Präzisionsfertigung'
                  : 'State-of-the-art NC and CNC machinery for precision manufacturing'
              },
              {
                icon: Target,
                title: lang === 'de' ? 'Qualitätskontrolle' : 'Quality Control',
                description: lang === 'de'
                  ? 'Strenge Qualitätsprüfungen in jeder Produktionsphase'
                  : 'Rigorous quality testing at every stage of production'
              },
              {
                icon: Users,
                title: lang === 'de' ? 'Erfahrenes Team' : 'Expert Team',
                description: lang === 'de'
                  ? 'Erfahrene Ingenieure und Techniker mit jahrzehntelanger Expertise'
                  : 'Experienced engineers and technicians with decades of expertise'
              }
            ].map((item, idx) => (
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
                    <item.icon className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-300">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <Card className="bg-gradient-to-br from-blue-600 to-blue-800 border-0 h-full">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {lang === 'de' ? 'Unsere Mission' : 'Our Mission'}
                  </h3>
                  <p className="text-blue-100 text-lg">
                    {lang === 'de'
                      ? 'Zuverlässige, hochwertige Kompressorventillösungen zu liefern, die den höchsten Industriestandards entsprechen und die Anforderungen unserer globalen Kunden in der Schifffahrts- und Offshore-Industrie übertreffen.'
                      : 'To deliver reliable, high-quality compressor valve solutions that meet the highest industry standards and exceed the expectations of our global clients in the marine and offshore industries.'}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 h-full">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {lang === 'de' ? 'Unsere Vision' : 'Our Vision'}
                  </h3>
                  <p className="text-slate-300 text-lg">
                    {lang === 'de'
                      ? 'Der führende globale Hersteller von Marine-Kompressorteilen zu werden, anerkannt für Innovation, Zuverlässigkeit und außerordentlichen Kundenservice.'
                      : 'To be the leading global manufacturer of marine compressor parts, recognized for innovation, reliability, and exceptional customer service.'}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Supply Capability */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <Globe className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">
              {lang === 'de' ? 'Globale Lieferfähigkeit' : 'Global Supply Capability'}
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Wir beliefern Kunden in über 50 Ländern weltweit mit zuverlässiger Logistik und pünktlicher Lieferung.'
                : 'We serve clients in over 50 countries worldwide with reliable logistics and on-time delivery.'}
            </p>
          </motion.div>

          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1587149185211-28a2ef4c9a10?w=1200&q=80"
              alt="Global Supply"
              fill
              className="object-cover"
            />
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
              {lang === 'de' ? 'Bereit für eine Partnerschaft?' : 'Ready to Partner With Us?'}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Kontaktieren Sie uns noch heute, um mehr darüber zu erfahren, wie wir Ihren Anforderungen an Marine-Kompressor-Ersatzteile gerecht werden können.'
                : 'Contact us today to learn more about how we can meet your marine compressor replacement part needs.'}
            </p>
            <Link href={`/${lang}/contact`}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg">
                {lang === 'de' ? 'Kontaktieren Sie uns' : 'Get in Touch'}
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