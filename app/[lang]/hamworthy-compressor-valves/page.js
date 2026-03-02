'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Wrench, Package } from 'lucide-react';

export default function HamworthyCompressorValves({ params }) {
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
              Hamworthy Compressor Valve Supplier
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Premium replacement valves for Hamworthy marine air compressors - ISO certified manufacturing with global delivery.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-bold text-white mb-6">Hamworthy Air Compressor Replacement Valves</h2>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                SL Engineering Company specializes in manufacturing high-quality replacement valves for Hamworthy marine air compressors. With over 30 years of experience in marine compressor components, we provide precision-engineered valve solutions that meet or exceed original equipment specifications for Hamworthy compressor systems.
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Hamworthy Valve Compatibility</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Our Hamworthy-compatible valves are manufactured using advanced CNC machining technology and high-grade materials to ensure optimal performance and longevity. Each valve component is designed to fit seamlessly into Hamworthy compressor systems, providing reliable operation under demanding marine conditions.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Wrench className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Suction Valves</h4>
                    <p className="text-slate-400">High-efficiency automatic suction valves for Hamworthy air compressors</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Package className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Delivery Valves</h4>
                    <p className="text-slate-400">Robust delivery valves ensuring optimal Hamworthy compressor performance</p>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Quality Assurance for Hamworthy Systems</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Every Hamworthy-compatible valve undergoes rigorous quality testing including pressure testing, dimensional verification, and hardness inspection. Our ISO 9001:2015 certified manufacturing process ensures consistent quality and reliable performance in critical marine applications.
              </p>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Precision-engineered for Hamworthy compressor specifications</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Extended service life under marine operating conditions</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Global availability with rapid delivery to ports worldwide</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Comprehensive technical support and documentation</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Global Supply for Hamworthy Equipment</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                SL Engineering maintains ready stock of Hamworthy-compatible valve components to ensure rapid delivery to vessel operators and maintenance facilities worldwide. Our established logistics network supports emergency replacements and planned maintenance schedules for Hamworthy marine air compressor systems.
              </p>
            </div>

            <div className="mt-12 text-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg">
                  Request Hamworthy Valve Quote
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