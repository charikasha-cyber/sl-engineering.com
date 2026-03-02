'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { translations } from '@/lib/translations';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Globe, Award, Factory, ShieldCheck, Wrench, Package, ChevronDown, Sparkles, Zap, Target } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <Header lang={lang} />
      
      {/* Hero Section with Modern Design */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 text-sm font-semibold">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                ISO 9001:2015 Certified Manufacturer
              </Badge>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
                  Marine Compressor
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Valve Solutions
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-4 leading-relaxed">
                Engineered for Endurance. Trusted Worldwide.
              </p>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-xl">
                {t.heroDescription}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href={`/${lang}/contact`}>
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 group">
                    {t.requestQuote}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href={`/${lang}/products`}>
                  <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg group">
                    {t.exploreProducts}
                    <Zap className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">ISO Certified</div>
                    <div className="text-sm text-gray-500">Quality Assured</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Globe className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">50+ Countries</div>
                    <div className="text-sm text-gray-500">Global Reach</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">30+ Years</div>
                    <div className="text-sm text-gray-500">Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=800&q=80"
                  alt="CNC Precision Manufacturing"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
              </div>
              {/* Floating Stats Cards */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold text-blue-600 mb-1">10,000+</div>
                <div className="text-gray-600">Valves Delivered</div>
              </div>
              <div className="absolute -top-8 -right-8 bg-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold text-green-600 mb-1">99.8%</div>
                <div className="text-gray-600">Quality Rate</div>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-8 h-8 text-blue-600" />
          </motion.div>
        </div>
      </section>

      {/* About Snapshot - Modern Card Design */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">About Us</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.aboutTitle}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.aboutDescription}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Factory, 
                title: "Advanced Manufacturing", 
                description: "State-of-the-art CNC machining for precision engineering",
                color: "blue"
              },
              { 
                icon: Award, 
                title: "ISO 9001:2015", 
                description: "Certified quality management systems and processes",
                color: "green"
              },
              { 
                icon: Target, 
                title: "30+ Years Experience", 
                description: "Trusted expertise in marine compressor valve manufacturing",
                color: "purple"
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
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 h-full bg-gradient-to-br from-white to-gray-50 group hover:-translate-y-2">
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-${item.color}-100 to-${item.color}-200 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className={`w-8 h-8 text-${item.color}-600`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={`/${lang}/about`}>
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                {t.discoverStory}
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Products Overview - Modern Grid */}
      <section className="py-20 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">Our Products</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.productsTitle}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t.productsSubtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: t.productSuction, 
                icon: Wrench, 
                link: '/products/suction-valves',
                gradient: 'from-blue-500 to-cyan-500',
                image: 'https://images.unsplash.com/photo-1606206886378-e49a19ad0933?w=400&q=80'
              },
              { 
                title: t.productDelivery, 
                icon: Package, 
                link: '/products/delivery-valves',
                gradient: 'from-purple-500 to-pink-500',
                image: 'https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=400&q=80'
              },
              { 
                title: t.productConcentric, 
                icon: Factory, 
                link: '/products/concentric-valves',
                gradient: 'from-green-500 to-teal-500',
                image: 'https://images.unsplash.com/photo-1647872903111-1b02d881df5c?w=400&q=80'
              },
              { 
                title: t.productReed, 
                icon: ShieldCheck, 
                link: '/products/reed-valves',
                gradient: 'from-orange-500 to-red-500',
                image: 'https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=400&q=80'
              }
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
                  <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 cursor-pointer h-full">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <product.icon className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <CardContent className="p-6 text-center bg-white">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                      <div className="flex items-center justify-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={`/${lang}/products`}>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 shadow-lg">
                {t.viewAllProducts}
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Compatible Brands - Modern Design */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-blue-100 text-blue-700">Compatibility</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.compatibleTitle}</h2>
            <p className="text-xl text-gray-600">{t.compatibleSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center max-w-4xl mx-auto">
            {['Hamworthy', 'Hatlapa', 'Sperre', 'Tanabe'].map((brand, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{brand}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner - Ultra Modern */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t.ctaTitle}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t.ctaDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg shadow-xl group">
                  {t.requestQuote}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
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
