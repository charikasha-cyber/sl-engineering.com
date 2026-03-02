'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { translations } from '@/lib/translations';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Globe, Award, Factory, ShieldCheck, Wrench, Package, ChevronDown } from 'lucide-react';

export default function HomePage({ params }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang]?.home || translations.en.home;

  useEffect(() => {
    setLang(params.lang || 'en');
    localStorage.setItem('preferredLanguage', params.lang || 'en');
  }, [params.lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Header lang={lang} />
      
      {/* Hero Section with Video */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
            poster="https://images.unsplash.com/photo-1647872903111-1b02d881df5c?w=1920&q=80"
          >
            <source src="https://cdn.coverr.co/videos/coverr-industrial-machinery-in-factory-5473/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-950"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-4 max-w-3xl mx-auto">
              {t.heroSubtitle}
            </p>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              {t.heroDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  {t.requestQuote}
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href={`/${lang}/products`}>
                <Button size="lg" variant="outline" className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-6 text-lg">
                  {t.exploreProducts}
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2 text-white">
                <Award className="w-6 h-6 text-blue-400" />
                <span>{t.isoTitle}</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Globe className="w-6 h-6 text-blue-400" />
                <span>{t.globalShipping}</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-6 h-6 text-blue-400" />
                <span>{t.yearsExperience}</span>
              </div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-8 h-8 text-blue-400" />
          </motion.div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">{t.aboutTitle}</h2>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                {t.aboutDescription}
              </p>
              <p className="text-slate-400 mb-8">
                {t.aboutDescription2}
              </p>
              <Link href={`/${lang}/about`}>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  {t.discoverStory}
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=800&q=80"
                alt="CNC Manufacturing"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">{t.productsTitle}</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">{t.productsSubtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: t.productSuction, icon: Wrench, link: '/products/suction-valves' },
              { title: t.productDelivery, icon: Package, link: '/products/delivery-valves' },
              { title: t.productConcentric, icon: Factory, link: '/products/concentric-valves' },
              { title: t.productReed, icon: ShieldCheck, link: '/products/reed-valves' }
            ].map((product, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/${lang}${product.link}`}>
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <product.icon className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                      <h3 className="text-xl font-semibold text-white mb-2">{product.title}</h3>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={`/${lang}/products`}>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                {t.viewAllProducts}
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Compatible Brands */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">{t.compatibleTitle}</h2>
            <p className="text-slate-300 text-lg">{t.compatibleSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {['Hamworthy', 'Hatlapa', 'Sperre', 'Tanabe'].map((brand, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 text-center hover:border-blue-500 transition-all"
              >
                <h3 className="text-2xl font-bold text-white">{brand}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SL */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">{t.whyChooseTitle}</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: t.isoTitle, description: t.isoDescription, icon: Award },
              { title: t.cncTitle, description: t.cncDescription, icon: Factory },
              { title: t.globalReachTitle, description: t.globalReachDescription, icon: Globe }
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
                  <CardContent className="p-8">
                    <item.icon className="w-16 h-16 text-blue-400 mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-slate-300">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl font-bold text-white mb-6">{t.ctaTitle}</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">{t.ctaDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg">
                  {t.requestQuote}
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href={`/${lang}/distributor`}>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg">
                  {t.becomeDistributor}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}