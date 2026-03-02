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
import { ArrowRight, CheckCircle2, Globe, Award, Factory, ShieldCheck, Wrench, Package, Ship, Anchor, Gauge, Zap, Users, TrendingUp } from 'lucide-react';

export default function HomePage({ params }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang]?.home || translations.en.home;

  useEffect(() => {
    setLang(params.lang || 'en');
    localStorage.setItem('preferredLanguage', params.lang || 'en');
  }, [params.lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen">
      <Header lang={lang} />
      
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1920&q=80"
          >
            <source src="https://cdn.coverr.co/videos/coverr-cargo-ship-in-the-ocean-6668/1080p.mp4" type="video/mp4" />
            <source src="https://cdn.coverr.co/videos/coverr-aerial-view-of-container-ship-8244/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 maritime-gradient opacity-75"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
        </div>

        {/* Animated Waves */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" className="animate-wave"></path>
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div variants={fadeIn}>
              <Badge className="mb-6 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-6 py-2 text-sm font-semibold backdrop-blur-sm">
                <Award className="w-4 h-4 mr-2 inline" />
                ISO 9001:2015 Certified Excellence
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
            >
              <span className="text-white block mb-2">
                Precision-Engineered
              </span>
              <span className="text-amber-400 block">
                Marine Compressor Valves
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl text-slate-300 mb-4 leading-relaxed max-w-3xl mx-auto"
            >
              Engineered for Endurance. Trusted Worldwide.
            </motion.p>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto"
            >
              Global provider of premium replacement parts for marine compressors since 1995, combining ISO-certified manufacturing with precision engineering and dependable service.
            </motion.p>
            
            <motion.div 
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="btn-gold px-10 py-7 text-lg group">
                  Request a Quote
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href={`/${lang}/products`}>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-10 py-7 text-lg backdrop-blur-sm">
                  Explore Products
                </Button>
              </Link>
            </motion.div>

            {/* Stats Bar */}
            <motion.div 
              variants={fadeIn}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {[
                { icon: Factory, number: "30+", label: "Years Experience" },
                { icon: Globe, number: "50+", label: "Countries Served" },
                { icon: CheckCircle2, number: "99.8%", label: "Quality Rate" },
                { icon: Ship, number: "10K+", label: "Valves Delivered" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
                  <stat.icon className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-sm text-slate-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-50 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-slate-100 text-slate-700">About SL Engineering</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Delivering Excellence in Marine Engineering Since 1995
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Established in 1995, SL Engineering Company has grown into a trusted name in the marine engineering industry, recognized for delivering high-performance, reliable compressor valve solutions to clients across the globe.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                As an ISO 9001:2015 certified company, our commitment to precision, innovation, and excellence is evident in every component we manufacture. We specialize in design, manufacturing, stocking, and export of replacement compressor valves compatible with major international brands.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Award, text: "ISO 9001:2015 Certified" },
                  { icon: Factory, text: "In-House Manufacturing" },
                  { icon: ShieldCheck, text: "Rigorous Quality Control" },
                  { icon: Globe, text: "Global Distribution" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-slate-700" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <Link href={`/${lang}/about`}>
                <Button className="btn-maritime">
                  Learn More About Us
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1717386255785-59c670564341?w=800&q=80"
                  alt="Manufacturing Facility"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl border border-slate-200 max-w-xs">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">100%</div>
                    <div className="text-sm text-slate-600">Quality Tested</div>
                  </div>
                </div>
                <p className="text-sm text-slate-500">Every valve undergoes rigorous quality inspection</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-slate-200 text-slate-700">Our Product Range</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Comprehensive Valve Solutions
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Precision-engineered replacement valves for marine compressors, designed for reliability under extreme conditions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "Automatic Suction Valves",
                description: "High-efficiency valves with maximum flow rate and minimal pressure drop",
                icon: Wrench,
                image: "https://images.unsplash.com/photo-1606206886378-e49a19ad0933?w=600&q=80",
                link: "/products/suction-valves",
                color: "from-blue-600 to-cyan-600"
              },
              { 
                title: "Delivery Valves",
                description: "Robust construction ensuring optimal compressor performance",
                icon: Package,
                image: "https://images.unsplash.com/photo-1555085575-47bd89db1be4?w=600&q=80",
                link: "/products/delivery-valves",
                color: "from-amber-600 to-orange-600"
              },
              { 
                title: "Concentric Valves",
                description: "Precision alignment for uniform wear and extended service life",
                icon: Gauge,
                image: "https://images.unsplash.com/photo-1647872903111-1b02d881df5c?w=600&q=80",
                link: "/products/concentric-valves",
                color: "from-green-600 to-teal-600"
              },
              { 
                title: "Reed Valves",
                description: "High-quality materials for efficient compressor operations",
                icon: ShieldCheck,
                image: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=600&q=80",
                link: "/products/reed-valves",
                color: "from-purple-600 to-pink-600"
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
                  <Card className="card-professional hover-lift hover-glow h-full group overflow-hidden">
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-60 mix-blend-multiply`}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                          <product.icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-slate-600 mb-4 text-sm leading-relaxed">{product.description}</p>
                      <div className="flex items-center text-blue-700 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                        View Details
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
              <Button size="lg" className="btn-maritime px-8">
                View All Products
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Compatible Brands */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-slate-100 text-slate-700">Brand Compatibility</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Compatible with Major Marine Compressor Brands
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our replacement parts ensure interchangeability and performance optimization
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Hamworthy", desc: "Air Compressors" },
              { name: "Hatlapa", desc: "Marine Systems" },
              { name: "Sperre", desc: "Compressor Solutions" },
              { name: "Tanabe", desc: "Industrial Equipment" }
            ].map((brand, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="card-professional text-center group">
                  <CardContent className="p-8">
                    <Anchor className="w-12 h-12 mx-auto mb-4 text-slate-400 group-hover:text-slate-700 transition-colors" />
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{brand.name}</h3>
                    <p className="text-sm text-slate-500">{brand.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-amber-500/20 text-amber-300 border border-amber-500/30">Why Choose Us</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Engineering Excellence You Can Trust
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "ISO 9001:2015 Certified",
                description: "All processes governed by ISO standards, ensuring consistent product quality, traceability, and customer satisfaction."
              },
              {
                icon: Factory,
                title: "Advanced CNC Manufacturing",
                description: "State-of-the-art NC and CNC machinery ensuring precision manufacturing with micrometer-level tolerances."
              },
              {
                icon: Users,
                title: "Expert Engineering Team",
                description: "Decades of combined experience in marine compressor valve design and manufacturing excellence."
              },
              {
                icon: ShieldCheck,
                title: "Rigorous Testing",
                description: "Every valve undergoes pressure testing, hardness inspection, and dimensional verification before delivery."
              },
              {
                icon: Globe,
                title: "Global Distribution",
                description: "Serving clients in 50+ countries with reliable logistics and on-time delivery to ports worldwide."
              },
              {
                icon: TrendingUp,
                title: "Continuous Innovation",
                description: "Using 3D modeling software and performance simulation tools for precision fit and optimal operation."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-blue-500/20 border border-white/20 flex items-center justify-center mb-6">
                      <feature.icon className="w-8 h-8 text-amber-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <Image
              src="https://images.unsplash.com/photo-1598194501777-edbff942e501?w=1920&q=80"
              alt="Background"
              fill
              className="object-cover"
            />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready to Experience Engineering Excellence?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Partner with SL Engineering for reliable, high-performance marine compressor valves. Our team is ready to support your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${lang}/contact`}>
                <Button size="lg" className="btn-gold px-10 py-7 text-lg">
                  Request a Quote
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href={`/${lang}/distributor`}>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-10 py-7 text-lg">
                  Become a Partner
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
