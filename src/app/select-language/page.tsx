
import { Suspense } from 'react';
import { EcoWiseLogo } from '@/components/icons';
import { LanguageSelector } from './_components/language-selector';
import { Skeleton } from '@/components/ui/skeleton';

function LanguageSelectorFallback() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 7 }).map((_, i) => (
        <Skeleton key={i} className="h-24 w-full" />
      ))}
    </div>
  );
}

export default function SelectLanguagePage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <EcoWiseLogo className="h-12 w-12 text-primary" />
          <h1 className="mt-4 text-3xl font-bold font-headline">Choose Your Language</h1>
          <p className="text-muted-foreground">Select your preferred language to continue.</p>
        </div>
        <Suspense fallback={<LanguageSelectorFallback />}>
          <LanguageSelector />
        </Suspense>
      </div>
    </div>
  );
}
