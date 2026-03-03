import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { companyInfo } from '../../data/mockData';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Globe,
  CheckCircle2,
  MessageSquare
} from 'lucide-react';

const ContactPage = () => {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const productInquiry = searchParams.get('product') || '';
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: productInquiry ? `Product Inquiry: ${productInquiry}` : '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-sky-50 via-blue-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            {t('contact.heroTitle')}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('contact.heroDescription')}
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {t('contact.formTitle')}
              </h2>
              
              {isSubmitted ? (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-8 text-center">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-800 mb-2">
                      {language === 'de' ? 'Vielen Dank!' : 'Thank You!'}
                    </h3>
                    <p className="text-green-700">
                      {language === 'de'
                        ? 'Ihre Nachricht wurde gesendet. Wir werden uns bald bei Ihnen melden.'
                        : 'Your message has been sent. We will get back to you soon.'}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">{t('contact.fullName')}</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={language === 'de' ? 'Max Mustermann' : 'John Doe'}
                        className="h-12"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('contact.email')} *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        className="h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('contact.phone')}</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 8900"
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">{t('contact.company')} *</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={language === 'de' ? 'Firmenname GmbH' : 'Company Name Inc.'}
                        className="h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">{t('contact.subject')} *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder={language === 'de' ? 'Betreff Ihrer Anfrage' : 'Subject of your inquiry'}
                      className="h-12"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">{t('contact.message')} *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={language === 'de' ? 'Ihre Nachricht...' : 'Your message...'}
                      className="min-h-[150px] resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white h-14 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transition-all"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {language === 'de' ? 'Wird gesendet...' : 'Sending...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        {t('contact.submit')}
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('contact.directTitle')}
                </h2>
                <p className="text-gray-600">
                  {t('contact.directDesc')}
                </p>
              </div>

              <div className="space-y-6">
                {/* Headquarters */}
                <Card className="bg-gray-50 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {t('contact.headquarters')}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {companyInfo.name} Pvt. Ltd.<br />
                          {companyInfo.address.line1}<br />
                          {companyInfo.address.city} - {companyInfo.address.postal}, {companyInfo.address.country}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Phone */}
                <Card className="bg-gray-50 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {t('contact.phoneLines')}
                        </h3>
                        <div className="space-y-1">
                          <a
                            href={`https://wa.me/${companyInfo.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                            className="flex items-center gap-2 text-gray-600 text-sm hover:text-blue-600 transition-colors"
                          >
                            <MessageSquare className="w-4 h-4 text-green-500" />
                            WhatsApp {t('contact.salesPhone').split(':')[0]}: {companyInfo.contact.sales}
                          </a>
                          <p className="text-gray-600 text-sm">
                            Support: {companyInfo.contact.support}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card className="bg-gray-50 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {t('contact.emailAddresses')}
                        </h3>
                        <div className="space-y-1">
                          <a
                            href={`mailto:${companyInfo.contact.generalEmail}`}
                            className="block text-gray-600 text-sm hover:text-blue-600 transition-colors"
                          >
                            General: {companyInfo.contact.generalEmail}
                          </a>
                          <a
                            href={`mailto:${companyInfo.contact.salesEmail}`}
                            className="block text-gray-600 text-sm hover:text-blue-600 transition-colors"
                          >
                            Sales: {companyInfo.contact.salesEmail}
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Hours */}
                <Card className="bg-gray-50 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {t('contact.businessHours')}
                        </h3>
                        <div className="space-y-1 text-gray-600 text-sm">
                          <p>{t('contact.hours1')}</p>
                          <p>{t('contact.hours2')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Delivery & Social */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Global Delivery */}
            <Card className="bg-white border-0 shadow-xl overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80"
                  alt="Global Delivery Network"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    {t('contact.globalTitle')}
                  </h3>
                </div>
                <p className="text-gray-600">
                  {t('contact.globalDesc')}
                </p>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 shadow-xl">
              <CardContent className="p-8 flex flex-col justify-center h-full">
                <h3 className="text-xl font-bold text-white mb-6">
                  {t('contact.connectTitle')}
                </h3>
                <p className="text-blue-100 mb-8">
                  {language === 'de'
                    ? 'Folgen Sie uns auf unseren sozialen Medien für die neuesten Updates und Nachrichten.'
                    : 'Follow us on our social media channels for the latest updates and news.'}
                </p>
                <div className="flex gap-4">
                  <a
                    href={companyInfo.social.facebook}
                    className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-6 h-6 text-white" />
                  </a>
                  <a
                    href={companyInfo.social.twitter}
                    className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-6 h-6 text-white" />
                  </a>
                  <a
                    href={companyInfo.social.linkedin}
                    className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-6 h-6 text-white" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;