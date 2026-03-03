import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { manufacturingCapabilities, qaStages, qaStagesDE } from '../../data/mockData';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import {
  ArrowRight,
  Factory,
  Boxes,
  Wrench,
  ClipboardCheck,
  CheckCircle2,
  Award
} from 'lucide-react';

const iconMap = {
  Factory,
  Boxes,
  Wrench,
  ClipboardCheck
};

const ManufacturingPage = () => {
  const { t, language } = useLanguage();
  const stages = language === 'de' ? qaStagesDE : qaStages;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-sky-50 via-blue-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            {t('manufacturing.heroTitle')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('manufacturing.heroDescription')}
          </p>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('manufacturing.capabilitiesTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {manufacturingCapabilities.map((cap) => {
              const Icon = iconMap[cap.icon] || Factory;
              return (
                <Card
                  key={cap.id}
                  className="group bg-white border border-gray-100 hover:border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={cap.image}
                      alt={language === 'de' ? cap.titleDE : cap.titleEN}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-blue-100 group-hover:bg-blue-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                        <Icon className="w-7 h-7 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {language === 'de' ? cap.titleDE : cap.titleEN}
                        </h3>
                        <p className="text-gray-600">
                          {language === 'de' ? cap.descDE : cap.descEN}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                <Award className="w-4 h-4" />
                ISO 9001:2015
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('manufacturing.qualityTitle')}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t('manufacturing.qualityDesc')}
              </p>
            </div>

            <Card className="bg-white border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {t('manufacturing.qaStages')}
                </h3>
                <div className="space-y-4">
                  {stages.map((stage, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-gray-700 pt-1">{stage}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('manufacturing.experienceTitle')}
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            {t('manufacturing.experienceDesc')}
          </p>
          <Link to="/contact">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              {t('manufacturing.discussNeeds')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ManufacturingPage;