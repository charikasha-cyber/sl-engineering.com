import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { products, compatibleBrands } from '../../data/mockData';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  ArrowRight,
  CheckCircle2,
  Settings,
  Truck,
  Mail,
  Wrench,
  Thermometer,
  Droplets,
  Clock,
  Box
} from 'lucide-react';

const ProductsPage = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('valves');

  const features = [
    { icon: Settings, text: language === 'de' ? 'Austauschbarkeit mit OEM-Baugruppen' : 'Interchangeability with OEM assemblies' },
    { icon: Thermometer, text: language === 'de' ? 'Hohe Wärmebeständigkeit' : 'High thermal resistance' },
    { icon: Droplets, text: language === 'de' ? 'Verbesserte Strömungseffizienz' : 'Enhanced flow efficiency' },
    { icon: Clock, text: language === 'de' ? 'Lange Betriebsdauer' : 'Long operational lifespan' },
    { icon: Wrench, text: language === 'de' ? 'Einfache Installation und Wartung' : 'Easy installation and maintenance' }
  ];

  const materialTests = [
    language === 'de' ? 'Kontinuierliche Druckzyklen' : 'Continuous pressure cycling',
    language === 'de' ? 'Temperaturschwankungen' : 'Temperature fluctuations',
    language === 'de' ? 'Korrosive maritime Bedingungen' : 'Corrosive marine conditions'
  ];

  const engineeringPoints = [
    language === 'de' ? '3D-CAD-Modellierung & simulationsbasiertes Engineering' : '3D CAD Modeling & Simulation-Based Engineering',
    language === 'de' ? 'Ventildynamik-Tests unter simulierter Last' : 'Valve Dynamics Testing Under Simulated Load Conditions',
    language === 'de' ? 'Strenge Feldversuche mit Schifffahrtspartnern' : 'Rigorous Field Trials with Marine Partners',
    language === 'de' ? 'Kontinuierliche Produktoptimierung' : 'Continuous Product Optimization Based on Feedback & Data'
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-sky-50 via-blue-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            {t('products.heroTitle')}
          </h1>
          <p className="text-xl text-blue-600 font-medium mb-6">{t('products.heroSubtitle')}</p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('products.heroDescription')}
          </p>
        </div>
      </section>

      {/* Products Tabs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full max-w-md mx-auto grid grid-cols-2 mb-12 bg-gray-100 p-1 rounded-full">
              <TabsTrigger
                value="valves"
                className="rounded-full data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3 font-medium transition-all"
              >
                {t('products.valvesTab')}
              </TabsTrigger>
              <TabsTrigger
                value="custom"
                className="rounded-full data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3 font-medium transition-all"
              >
                {t('products.customTab')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="valves" className="mt-0">
              {/* Valves Section */}
              <div className="space-y-16">
                {/* Intro */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900">{t('products.valvesTitle')}</h2>
                    <p className="text-gray-600 leading-relaxed">{t('products.valvesDescription')}</p>
                    <p className="text-gray-600 leading-relaxed">
                      {language === 'de'
                        ? 'Unsere Ventile eignen sich für verschiedene Kompressorkonfigurationen — von Niederdruckschmiersystemen bis zu Hochdruck-ölfreien Luftkompressoren.'
                        : 'Our valves are suitable for a wide variety of compressor configurations — from low-pressure lubrication systems to high-pressure, oil-free air compressors.'}
                    </p>
                  </div>
                  <div>
                    <img
                      src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80"
                      alt="Compressor Valves"
                      className="rounded-2xl shadow-xl"
                    />
                  </div>
                </div>

                {/* Product Range */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">{t('products.productRange')}</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                      <Card
                        key={product.id}
                        className="group bg-white border border-gray-100 hover:border-blue-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                          <img
                            src={product.image}
                            alt={language === 'de' ? product.nameDE : product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <CardContent className="p-6">
                          <h4 className="text-lg font-semibold text-gray-900 mb-3">
                            {language === 'de' ? product.nameDE : product.name}
                          </h4>
                          <Link
                            to={`/contact?product=${encodeURIComponent(product.name)}`}
                            className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm hover:gap-3 transition-all"
                          >
                            {t('products.requestInfo')}
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Features & Compatibility */}
                <div className="grid lg:grid-cols-2 gap-12">
                  {/* Engineered For */}
                  <Card className="bg-gray-50 border-0">
                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-6">{t('products.engineeredFor')}</h3>
                      <div className="space-y-4">
                        {features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <feature.icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="text-gray-700">{feature.text}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Compatible With */}
                  <Card className="bg-blue-600 border-0">
                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold text-white mb-6">{t('products.compatibleWith')}</h3>
                      <div className="space-y-3">
                        {compatibleBrands.map((brand, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-blue-200" />
                            <p className="text-white">{brand}</p>
                          </div>
                        ))}
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-blue-200" />
                          <p className="text-white">{language === 'de' ? 'Andere Legacy-Systeme' : 'Other Custom or Legacy Systems'}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="custom" className="mt-0">
              <div className="text-center py-16">
                <Box className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {language === 'de' ? 'Maßgeschneiderte Lösungen' : 'Custom Solutions'}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                  {language === 'de'
                    ? 'Wir bieten maßgeschneiderte Ventillösungen für spezielle Anforderungen. Kontaktieren Sie uns für Ihre individuellen Bedürfnisse.'
                    : 'We offer customized valve solutions for special requirements. Contact us for your individual needs.'}
                </p>
                <Link to="/contact">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full font-semibold">
                    {t('about.contactExperts')}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">{t('products.materialsTitle')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('products.materialsDesc')}</p>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Jedes Produkt wird getestet für:'
                  : 'Each product is tested to perform under:'}
              </p>
              <div className="space-y-3">
                {materialTests.map((test, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <p className="text-gray-700">{test}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Wir wählen Materialien basierend auf Ermüdungsfestigkeit, Korrosionsbeständigkeit und Ventillebensdauer.'
                  : 'We select materials based on fatigue strength, corrosion resistance, and valve life expectancy.'}
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=600&q=80"
                alt="Materials Quality"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80"
                alt="Engineering Design"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">{t('products.engineeringTitle')}</h2>
              <div className="space-y-4">
                {engineeringPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 font-semibold text-sm">{idx + 1}</span>
                    </div>
                    <p className="text-gray-700 pt-1">{point}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed pt-4">
                {language === 'de'
                  ? 'Unsere interne Designfähigkeit stellt sicher, dass jedes Ventil nicht nur passt — es funktioniert besser und länger.'
                  : 'Our in-house design capability ensures that each valve not only fits — it performs better and longer than standard alternatives.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Delivery */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white space-y-6">
              <Truck className="w-12 h-12 text-blue-200" />
              <h2 className="text-3xl font-bold">{t('products.deliveryTitle')}</h2>
              <p className="text-blue-100 leading-relaxed">{t('products.deliveryDesc')}</p>
              <p className="text-blue-100 leading-relaxed">
                {language === 'de'
                  ? 'Ob Sie eine Einzellieferung oder Großauftragsunterstützung benötigen, unser Logistikteam sorgt für schnelle Abwicklung.'
                  : 'Whether you need a one-off shipment or bulk order support, our logistics team ensures quick turnaround.'}
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=80"
                alt="Global Shipping"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t('products.ctaTitle')}
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            {t('products.ctaDesc')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                {t('products.letsConnect')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="mailto:Hello@sl-engineering.com">
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 rounded-full text-base font-semibold transition-all">
                <Mail className="mr-2 w-5 h-5" />
                {t('products.emailUs')}
              </Button>
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-8">
            {language === 'de'
              ? 'Hinweis: SL Engineering Company erhebt keinen Anspruch darauf, ein Unternehmen zu vertreten, dessen Namen auf dieser Website erscheinen könnten.'
              : 'Disclaimer: SL Engineering Company does not claim to represent any company whose makes or trade names may appear on this website.'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;