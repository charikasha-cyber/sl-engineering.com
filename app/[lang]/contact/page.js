'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function ContactPage({ params }) {
  const lang = params?.lang || 'en';
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    compressorBrand: '',
    modelNumber: '',
    partNumber: '',
    quantity: '',
    message: ''
  });

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...formData, lang })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(
          lang === 'de'
            ? 'Ihre Anfrage wurde erfolgreich übermittelt!'
            : 'Your enquiry has been successfully submitted!'
        );
        
        // Reset form
        setFormData({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          country: '',
          compressorBrand: '',
          modelNumber: '',
          partNumber: '',
          quantity: '',
          message: ''
        });

        // Redirect to success page after 2 seconds
        setTimeout(() => {
          router.push(`/${lang}/contact/success`);
        }, 2000);
      } else {
        toast.error(
          lang === 'de'
            ? 'Fehler beim Senden der Anfrage. Bitte versuchen Sie es erneut.'
            : 'Error sending enquiry. Please try again.'
        );
      }
    } catch (error) {
      toast.error(
        lang === 'de'
          ? 'Fehler beim Senden der Anfrage. Bitte versuchen Sie es erneut.'
          : 'Error sending enquiry. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Header lang={lang} />
      <Toaster position="top-right" />
      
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
              {lang === 'de' ? 'Kontakt & Angebotsanfrage' : 'Contact & RFQ'}
            </h1>
            <p className="text-xl text-slate-300">
              {lang === 'de'
                ? 'Fordern Sie ein Angebot an oder kontaktieren Sie uns für weitere Informationen'
                : 'Request a quote or contact us for more information'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="lg:col-span-1 space-y-6"
            >
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {lang === 'de' ? 'E-Mail' : 'Email'}
                      </h3>
                      <a href="mailto:max@sl-engineering.com" className="text-slate-300 hover:text-blue-400">
                        max@sl-engineering.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {lang === 'de' ? 'Telefon' : 'Phone'}
                      </h3>
                      <p className="text-slate-300">+XX XXX XXX XXXX</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-blue-400 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {lang === 'de' ? 'Adresse' : 'Address'}
                      </h3>
                      <p className="text-slate-300">
                        SL Engineering Company<br />
                        {lang === 'de' ? 'Standort wird in Kürze bekannt gegeben' : 'Location Coming Soon'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* RFQ Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">
                    {lang === 'de' ? 'Angebotsanfrage' : 'Request for Quote'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="fullName" className="text-slate-300">
                          {lang === 'de' ? 'Vollständiger Name' : 'Full Name'} *
                        </Label>
                        <Input
                          id="fullName"
                          required
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="company" className="text-slate-300">
                          {lang === 'de' ? 'Firmenname' : 'Company Name'} *
                        </Label>
                        <Input
                          id="company"
                          required
                          value={formData.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="email" className="text-slate-300">
                          {lang === 'de' ? 'E-Mail' : 'Email'} *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-slate-300">
                          {lang === 'de' ? 'Telefon' : 'Phone'}
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="country" className="text-slate-300">
                        {lang === 'de' ? 'Land' : 'Country'} *
                      </Label>
                      <Input
                        id="country"
                        required
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        className="bg-slate-900 border-slate-700 text-white"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="compressorBrand" className="text-slate-300">
                          {lang === 'de' ? 'Kompressormarke' : 'Compressor Brand'}
                        </Label>
                        <Select value={formData.compressorBrand} onValueChange={(value) => handleChange('compressorBrand', value)}>
                          <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hamworthy">Hamworthy</SelectItem>
                            <SelectItem value="hatlapa">Hatlapa</SelectItem>
                            <SelectItem value="sperre">Sperre</SelectItem>
                            <SelectItem value="tanabe">Tanabe</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="modelNumber" className="text-slate-300">
                          {lang === 'de' ? 'Modellnummer' : 'Model Number'}
                        </Label>
                        <Input
                          id="modelNumber"
                          value={formData.modelNumber}
                          onChange={(e) => handleChange('modelNumber', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="partNumber" className="text-slate-300">
                          {lang === 'de' ? 'Teilenummer' : 'Part Number'}
                        </Label>
                        <Input
                          id="partNumber"
                          value={formData.partNumber}
                          onChange={(e) => handleChange('partNumber', e.target.value)}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="quantity" className="text-slate-300">
                        {lang === 'de' ? 'Menge' : 'Quantity'}
                      </Label>
                      <Input
                        id="quantity"
                        value={formData.quantity}
                        onChange={(e) => handleChange('quantity', e.target.value)}
                        className="bg-slate-900 border-slate-700 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-slate-300">
                        {lang === 'de' ? 'Nachricht' : 'Message'}
                      </Label>
                      <Textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className="bg-slate-900 border-slate-700 text-white"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {loading ? (
                        lang === 'de' ? 'Wird gesendet...' : 'Sending...'
                      ) : (
                        <>
                          {lang === 'de' ? 'Anfrage senden' : 'Submit Enquiry'}
                          <Send className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}