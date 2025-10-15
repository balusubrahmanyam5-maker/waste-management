
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'te', name: 'Telugu' },
  { code: 'ta', name: 'Tamil' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'kn', name: 'Kannada' },
  { code: 'mr', name: 'Marathi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'pa', name: 'Punjabi' },
];

export function LanguageSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');

  const handleLanguageSelect = (langCode: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred_language', langCode);
    }
    const redirectPath = role === 'admin' ? '/admin/dashboard' : '/citizen/dashboard';
    router.push(redirectPath);
  };

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {languages.map((lang) => (
        <Card
          key={lang.code}
          className="cursor-pointer bg-primary text-primary-foreground transition-transform duration-300 hover:-translate-y-2 hover:bg-primary/90 hover:shadow-xl"
          onClick={() => handleLanguageSelect(lang.code)}
        >
          <CardContent className="flex flex-col items-center justify-center p-6">
            <h3 className="text-lg font-semibold">{lang.name}</h3>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
