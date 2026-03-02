'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function SuccessPage({ params }) {
  const lang = params?.lang || 'en';

  useEffect(() => {
    localStorage.setItem('preferredLanguage', lang);
  }, [lang]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <Header lang={lang} />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-2xl mx-auto text-center"
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-12">
                <CheckCircle2 className="w-24 h-24 text-green-400 mx-auto mb-6" />
                <h1 className="text-4xl font-bold text-white mb-4">
                  {lang === 'de' ? 'Vielen Dank!' : 'Thank You!'}
                </h1>
                <p className="text-xl text-slate-300 mb-2">
                  {lang === 'de'
                    ? 'Ihre Anfrage wurde erfolgreich übermittelt.'
                    : 'Your enquiry has been successfully submitted.'}
                </p>
                <p className="text-slate-400 mb-8">
                  {lang === 'de'
                    ? 'Unser Team wird innerhalb von 24 Stunden antworten.'
                    : 'Our team will respond within 24 hours.'}
                </p>
                <Link href={`/${lang}`}>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    {lang === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}
                    <ArrowRight className="ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}