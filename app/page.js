'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RootRedirect() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Geo-detection: Check if user is from German-speaking countries
    const detectLanguage = async () => {
      try {
        // Try to get user's location
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        // Check if user is from Germany, Austria, or Switzerland
        const germanCountries = ['DE', 'AT', 'CH'];
        
        if (germanCountries.includes(data.country_code)) {
          router.push('/de');
        } else {
          router.push('/en');
        }
      } catch (error) {
        // Default to English if geo-detection fails
        router.push('/en');
      }
    };

    // Check localStorage for saved preference
    const savedLang = localStorage.getItem('preferredLanguage');
    
    if (savedLang) {
      router.push(`/${savedLang}`);
    } else {
      detectLanguage();
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p className="text-white text-lg">Loading...</p>
      </div>
    </div>
  );
}