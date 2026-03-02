'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Wrench, Package } from 'lucide-react';

export default function SperreCompressorValves({ params }) {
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
      
      <section className="relative pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Sperre Compressor Valve Manufacturer
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              High-performance replacement valves for Sperre marine compressors - precision engineering for reliable operations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-bold text-white mb-6">Sperre Air Compressor Replacement Parts</h2>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                SL Engineering Company manufactures premium replacement valves optimized for Sperre marine air compressor systems. Our Sperre-compatible valve components are engineered to deliver exceptional performance and reliability, meeting the demanding requirements of modern maritime operations.
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Sperre Valve Solutions</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                With decades of experience in marine compressor valve manufacturing, SL Engineering provides a comprehensive range of Sperre-compatible valves including automatic suction valves, delivery valves, and check valves. Each component is manufactured to precise specifications using advanced CNC technology.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Wrench className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Automatic Valves</h4>
                    <p className="text-slate-400">Precision suction valves for Sperre compressor systems</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Package className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Delivery Systems</h4>
                    <p className="text-slate-400">High-pressure delivery valves for optimal Sperre performance</p>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Manufacturing Excellence for Sperre Equipment</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Our ISO 9001:2015 certified manufacturing facility produces Sperre-compatible valves using high-grade materials and precision machining processes. Every valve undergoes comprehensive testing to ensure optimal performance in Sperre compressor applications.
              </p>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Designed specifically for Sperre compressor compatibility</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Superior materials for extended operational life</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Worldwide delivery with comprehensive documentation</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Technical support for Sperre system integration</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Global Availability</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                SL Engineering maintains inventory of Sperre-compatible valve components to support rapid delivery worldwide. Our global logistics network ensures that vessel operators have access to critical replacement parts when needed, minimizing downtime and maintaining operational efficiency.
              </p>
            </div>

            <div className="mt-12 text-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg">
                  Request Sperre Valve Quote
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}