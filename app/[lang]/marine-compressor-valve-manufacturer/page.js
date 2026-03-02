'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Award, Globe, Factory } from 'lucide-react';

export default function MarineCompressorValveManufacturer({ params }) {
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
              Marine Compressor Valve Manufacturer
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Leading global manufacturer of precision-engineered marine compressor valves with ISO 9001:2015 certification and 30+ years of industry expertise.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-bold text-white mb-6">Industry-Leading Marine Compressor Valve Manufacturing</h2>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                SL Engineering Company stands as a premier marine compressor valve manufacturer, delivering precision-engineered valve solutions to the global maritime industry since 1995. Our commitment to manufacturing excellence, combined with ISO 9001:2015 certification, ensures that every valve component meets the highest international standards for quality, reliability, and performance.
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Comprehensive Valve Manufacturing Capabilities</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                As a specialized marine compressor valve manufacturer, we utilize state-of-the-art CNC machining technology and precision engineering processes to produce a complete range of valve components. Our manufacturing facility is equipped with advanced NC and CNC machinery, enabling us to maintain micrometer-level tolerances and ensure consistent quality across all production runs.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Award className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">ISO 9001:2015 Certified</h4>
                    <p className="text-slate-400">Rigorous quality management systems ensuring consistent manufacturing excellence</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6">
                    <Factory className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">Advanced Manufacturing</h4>
                    <p className="text-slate-400">CNC precision machining for superior valve component quality</p>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Marine Valve Product Range</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Our marine compressor valve manufacturing expertise encompasses a comprehensive range of products including automatic suction valves, delivery valves, concentric valves, reed valves, and check valves. Each product line is engineered to provide optimal performance in demanding marine environments, ensuring reliable operation under extreme pressure and temperature conditions.
              </p>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Automatic Suction Valves - High-efficiency design for maximum flow rate</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Delivery Valves - Robust construction for optimal compressor performance</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Concentric Valves - Precision-engineered for uniform wear characteristics</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Reed Valves - High-quality materials for extended service life</span>
                </li>
                <li className="flex items-start text-slate-300 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Check Valves - Reliable backflow prevention systems</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Compatible with Major Marine Compressor Brands</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Our valve manufacturing process incorporates precise specifications to ensure compatibility with major marine compressor brands including Hamworthy, Hatlapa, Sperre, and Tanabe. This compatibility assurance, combined with our rigorous testing protocols, provides vessel operators and maintenance teams with reliable replacement valve solutions that match or exceed OEM specifications.
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Quality Control and Testing</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Every valve manufactured at our facility undergoes comprehensive quality control testing, including pressure testing, hardness testing, dimensional inspection, and final quality verification. Our commitment to manufacturing excellence ensures that each valve component delivers reliable performance in critical marine applications.
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 mt-8">Global Supply and Distribution</h3>
              
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                As a global marine compressor valve manufacturer, SL Engineering serves clients in over 50 countries worldwide. Our established logistics network ensures on-time delivery of valve components to ports and service centers globally, supported by comprehensive export documentation and secure packaging protocols.
              </p>
            </div>

            <div className="mt-12 text-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg">
                  Request a Quote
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