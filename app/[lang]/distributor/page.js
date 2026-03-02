'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Handshake, TrendingUp, HeadphonesIcon, Award, ArrowRight } from 'lucide-react';

export default function DistributorPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const benefits = [
    {
      title: lang === 'de' ? 'Herstellungskapazität' : 'Manufacturing Capacity',
      description: lang === 'de'
        ? 'Große Produktionskapazität zur Unterstützung Ihrer Geschäftsanforderungen.'
        : 'Large production capacity to support your business needs.',
      icon: TrendingUp
    },
    {
      title: lang === 'de' ? 'Konsistente Versorgung' : 'Consistent Supply',
      description: lang === 'de'
        ? 'Zuverlässige Lagerführung gewährleistet pünktliche Lieferungen.'
        : 'Reliable inventory management ensures on-time deliveries.',
      icon: Award
    },
    {
      title: lang === 'de' ? 'Technischer Support' : 'Technical Support',
      description: lang === 'de'
        ? 'Umfassende technische Unterstützung für Sie und Ihre Kunden.'
        : 'Comprehensive technical assistance for you and your customers.',
      icon: HeadphonesIcon
    },
    {
      title: lang === 'de' ? 'Kommerzielle Flexibilität' : 'Commercial Flexibility',
      description: lang === 'de'
        ? 'Wettbewerbsfähige Preise und flexible Zahlungsbedingungen.'
        : 'Competitive pricing and flexible payment terms.',
      icon: Handshake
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
              {lang === 'de' ? 'Händlerpartnerschaft' : 'Distributor Partnership'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de'
                ? 'Werden Sie Teil unseres globalen Vertriebsnetzwerks'
                : 'Become part of our global distribution network'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              {lang === 'de' ? 'Warum mit uns zusammenarbeiten' : 'Why Partner With Us'}
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Gemeinsam können wir die Marine-Industrie mit zuverlässigen, hochwertigen Kompressor-Ersatzteilen versorgen.'
                : 'Together we can serve the marine industry with reliable, high-quality compressor replacement parts.'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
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
                    <benefit.icon className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                    <p className="text-slate-300">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Details */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                {lang === 'de' ? 'Partnerschaft-Vorteile' : 'Partnership Benefits'}
              </h2>
              <ul className="space-y-4 text-slate-300 text-lg">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-xl">✓</span>
                  <span>
                    {lang === 'de'
                      ? 'Exklusivitätsrechte in ausgewählten Regionen'
                      : 'Exclusivity rights in selected regions'}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-xl">✓</span>
                  <span>
                    {lang === 'de'
                      ? 'Marketing- und Vertriebsunterstützung'
                      : 'Marketing and sales support materials'}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-xl">✓</span>
                  <span>
                    {lang === 'de'
                      ? 'Produktschulungen und technische Workshops'
                      : 'Product training and technical workshops'}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-xl">✓</span>
                  <span>
                    {lang === 'de'
                      ? 'Dedizierter Kundenbetreuer'
                      : 'Dedicated account manager'}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-xl">✓</span>
                  <span>
                    {lang === 'de'
                      ? 'Attraktive Margen und Volumenboni'
                      : 'Attractive margins and volume bonuses'}
                  </span>
                </li>
              </ul>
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
                src="https://images.unsplash.com/photo-1598194501777-edbff942e501?w=800&q=80"
                alt="Partnership"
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
              {lang === 'de' ? 'Interessiert an einer Partnerschaft?' : 'Interested in Partnering?'}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {lang === 'de'
                ? 'Kontaktieren Sie uns noch heute, um Partnerschaftsmöglichkeiten zu besprechen.'
                : 'Contact us today to discuss partnership opportunities.'}
            </p>
            <Link href={`/${lang}/contact`}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg">
                {lang === 'de' ? 'Kontaktieren Sie uns' : 'Contact Us'}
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