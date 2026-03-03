import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { heroImages, products, coreStrengths } from '../../data/mockData';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import {
  CheckCircle2,
  ArrowRight,
  Award,
  Cog,
  TestTube,
  Globe,
  Shield,
  ChevronLeft,
  ChevronRight,
  Ship,
  Factory,
  Users
} from 'lucide-react';

const iconMap = {
  Award,
  Cog,
  TestTube,
  Globe,
  Shield
};

const HomePage = () => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] bg-gradient-to-br from-sky-50 via-blue-50 to-white">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-2xl opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="block">{t('hero.title')}</span>
                <span className="block text-blue-600">{t('hero.titleHighlight')}</span>
                <span className="block">{t('hero.subtitle')}</span>
              </h1>
              
              <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                {t('hero.description')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all group">
                    {t('hero.exploreProducts')}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 rounded-full text-base font-semibold transition-all">
                    {t('hero.requestQuote')}
                  </Button>
                </Link>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                {[t('hero.badge1'), t('hero.badge2'), t('hero.badge3')].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-sm text-gray-600 font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image Carousel */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                {heroImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Marine Engineering ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentSlide
                          ? 'w-6 bg-white'
                          : 'bg-white/60 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">25+</p>
                    <p className="text-sm text-gray-500">{language === 'de' ? 'Jahre Erfahrung' : 'Years Experience'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {language === 'de' ? 'Über SL Engineering' : 'About SL Engineering Company'}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Seit unserer Gründung 1995 ist SL Engineering Company zu einem vertrauenswürdigen Namen in der Schiffstechnik-Industrie geworden, anerkannt für die Lieferung von hochleistungsfähigen, zuverlässigen Kompressorventillösungen an Kunden weltweit.'
                  : 'Established in 1995, SL Engineering Company has grown into a trusted name in the marine engineering industry, recognized for delivering high-performance, reliable compressor valve solutions to clients across the globe.'}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Als ISO 9001:2015 zertifiziertes Unternehmen zeigt sich unser Engagement für Präzision, Innovation und Exzellenz in jeder von uns hergestellten Komponente.'
                  : 'As an ISO 9001:2015 certified company, our commitment to precision, innovation, and excellence is evident in every component we manufacture.'}
              </p>
              <Link to="/about">
                <Button variant="outline" className="mt-4 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-full px-6">
                  {language === 'de' ? 'Unsere Geschichte Entdecken' : 'Discover Our Story'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80"
                alt="SL Engineering Team"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-xl p-6 shadow-xl">
                <p className="text-3xl font-bold">ISO</p>
                <p className="text-sm opacity-90">9001:2015</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === 'de' ? 'Was uns Auszeichnet' : 'What Sets Us Apart'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {language === 'de'
                ? 'Unser Engagement für Qualität, Innovation und Kundenerfolg definiert unseren Ansatz.'
                : 'Our dedication to quality, innovation, and customer success defines our approach.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreStrengths.slice(0, 5).map((strength, idx) => {
              const Icon = iconMap[strength.icon] || Award;
              return (
                <Card
                  key={strength.id}
                  className="group bg-white hover:bg-blue-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-blue-100 group-hover:bg-blue-200 rounded-xl flex items-center justify-center mb-6 transition-colors">
                      <Icon className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {language === 'de' ? strength.titleDE : strength.titleEN}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'de' ? strength.descDE : strength.descEN}
                    </p>
                  </CardContent>
                </Card>
              );
            })}

            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 shadow-xl overflow-hidden">
              <CardContent className="p-8 flex flex-col justify-center h-full">
                <h3 className="text-xl font-semibold text-white mb-3">
                  {language === 'de' ? 'Produkte Entdecken' : 'Explore Our Products'}
                </h3>
                <p className="text-blue-100 mb-6">
                  {language === 'de'
                    ? 'Hocheffiziente automatische Saugventile für Schiffskompressoren'
                    : 'High-efficiency automatic valves for marine compressors'}
                </p>
                <Link to="/products">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-full">
                    {language === 'de' ? 'Mehr Erfahren' : 'Learn More'}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === 'de' ? 'Unsere Produktpalette' : 'Our Product Portfolio'}
              </h2>
              <p className="text-gray-600 max-w-xl">
                {language === 'de'
                  ? 'Präzisionsgefertigte Ersatzventile für höchste OEM-Spezifikationen.'
                  : 'Precision-engineered replacement valves designed to meet or exceed OEM specifications.'}
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-full">
                {language === 'de' ? 'Alle Produkte' : 'View All Products'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <Card
                key={product.id}
                className="group bg-white border border-gray-100 hover:border-blue-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={language === 'de' ? product.nameDE : product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {language === 'de' ? product.nameDE : product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <Link
                    to="/contact"
                    className="text-blue-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    {t('products.requestInfo')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, value: 'ISO 9001:2015', label: language === 'de' ? 'Zertifiziert' : 'Certified' },
              { icon: Globe, value: '50+', label: language === 'de' ? 'Länder Bedient' : 'Countries Served' },
              { icon: Factory, value: '25+', label: language === 'de' ? 'Jahre Erfahrung' : 'Years Experience' },
              { icon: Users, value: '1000+', label: language === 'de' ? 'Zufriedene Kunden' : 'Happy Clients' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <stat.icon className="w-10 h-10 text-blue-200 mx-auto mb-4" />
                <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-blue-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {language === 'de'
              ? 'Lassen Sie uns etwas Zuverlässiges bauen. Zusammen.'
              : "Let's Build Something Reliable. Together."}
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            {language === 'de'
              ? 'Ob Sie Flottenmanager, Schiffsingenieur oder Beschaffungsspezialist sind — SL Engineering ist Ihr zuverlässiger Partner.'
              : 'Whether you are an offshore operator, marine engineer, or procurement specialist — SL Engineering is your reliable partner.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                {t('about.contactExperts')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-100 px-8 py-6 rounded-full text-base font-semibold transition-all">
                {t('common.learnMore')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;