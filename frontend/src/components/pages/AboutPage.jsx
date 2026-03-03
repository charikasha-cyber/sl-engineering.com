import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { coreStrengths, trustPoints } from '../../data/mockData';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import {
  ArrowRight,
  Award,
  Cog,
  TestTube,
  Globe,
  Shield,
  CheckCircle2,
  Building2,
  Cpu,
  Palette,
  Heart,
  Leaf,
  FileCheck
} from 'lucide-react';

const iconMap = {
  Award,
  Cog,
  TestTube,
  Globe,
  Shield
};

const AboutPage = () => {
  const { t, language } = useLanguage();

  return (
    <div className="overflow-hidden w-full">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-sky-50 via-blue-50 to-white w-full">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="relative w-full px-6 sm:px-12 lg:px-20 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 italic">
            {t('about.heroTitle')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('about.heroDescription')}
          </p>
        </div>
      </section>

      {/* Evolution Section */}
      <section className="py-24 bg-white w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('about.evolutionTitle')}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t('about.evolutionDescription')}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Unsere Reise ist geprägt von kontinuierlichem Wachstum, technologischem Fortschritt und einem unermüdlichen Fokus auf Kundenbedürfnisse.'
                  : 'Our journey is marked by continuous growth, technological advancement, and an unwavering focus on customer needs.'}
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80"
                alt="SL Engineering Evolution"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50 w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white border-0 shadow-xl overflow-hidden">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('about.missionTitle')}</h3>
                <p className="text-gray-600 leading-relaxed">{t('about.missionDescription')}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 shadow-xl overflow-hidden">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{t('about.visionTitle')}</h3>
                <p className="text-blue-100 leading-relaxed">{t('about.visionDescription')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="py-24 bg-white w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('about.strengthsTitle')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreStrengths.map((strength) => {
              const Icon = iconMap[strength.icon] || Award;
              return (
                <Card
                  key={strength.id}
                  className="group bg-white hover:bg-blue-50 border border-gray-100 hover:border-blue-200 shadow-md hover:shadow-xl transition-all duration-300"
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
          </div>
        </div>
      </section>

      {/* Why Clients Trust Us */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80"
                alt="Engineering Excellence"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('about.whyTrustTitle')}
              </h2>
              <div className="space-y-4">
                {trustPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <p className="text-gray-700 font-medium">
                      {language === 'de' ? point.de : point.en}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">
                {language === 'de'
                  ? 'Ob Sie ein Offshore-Betreiber, Schiffsingenieur oder Beschaffungsspezialist sind — SL Engineering ist Ihr zuverlässiger Partner.'
                  : 'Whether you are an offshore operator, marine engineer, or procurement specialist — SL Engineering is your reliable partner.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ISO Certification */}
      <section className="py-24 bg-white w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                <FileCheck className="w-4 h-4" />
                {t('about.certificationTitle')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {language === 'de' ? 'Qualitätsverpflichtung' : 'Commitment to Quality'}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t('about.certificationDesc')}
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80"
                alt="ISO Certification"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                <p className="text-3xl font-bold text-blue-600">ISO</p>
                <p className="text-lg font-semibold text-gray-700">9001:2015</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-24 bg-gray-50 w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('about.infrastructureTitle')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: t('about.infra1Title'),
                desc: t('about.infra1Desc')
              },
              {
                icon: Cpu,
                title: t('about.infra2Title'),
                desc: t('about.infra2Desc')
              },
              {
                icon: Palette,
                title: t('about.infra3Title'),
                desc: t('about.infra3Desc')
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-white border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HSE Section */}
      <section className="py-24 bg-white w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80"
                alt="HSE Practices"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t('about.hseTitle')}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t('about.hseDesc')}
              </p>
              <div className="space-y-4">
                {[
                  { icon: Heart, text: t('about.hse1') },
                  { icon: Leaf, text: t('about.hse2') },
                  { icon: FileCheck, text: t('about.hse3') }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-gray-700 pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-700 w-full">
        <div className="w-full px-6 sm:px-12 lg:px-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('about.joinJourneyTitle')}
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            {t('about.joinJourneyDesc')}
          </p>
          <Link to="/contact">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              {t('about.contactExperts')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;