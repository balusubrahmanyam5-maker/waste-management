import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, Recycle, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EcoWiseLogo } from '@/components/icons';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  const features = [
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Classification',
      description: 'Automatically categorize waste with our smart image recognition technology.',
    },
    {
      icon: <Recycle className="h-8 w-8 text-primary" />,
      title: 'Predictive Analytics',
      description: 'Forecast waste generation hotspots to optimize collection routes and resource allocation.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Incentivize Recycling',
      description: 'Reward citizens for their contributions and track community impact in real-time.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <EcoWiseLogo className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-semibold text-primary">Eco Vision</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative h-[60vh] w-full md:h-[70vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground">
            <div className="container px-4 md:px-6">
              <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Building a Greener Tomorrow, One Report at a Time
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg text-foreground/80 md:text-xl">
                Join the Eco Vision movement. Use AI to classify waste, help optimize city services, and earn rewards for
                making your community cleaner.
              </p>
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/login">
                    Report Waste Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Smarter Waste Management for a Sustainable Future
              </h2>
              <p className="mt-4 text-foreground/80 md:text-lg">
                Eco Vision leverages cutting-edge technology to transform urban waste management, making it more efficient,
                data-driven, and community-focused.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card py-6">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <EcoWiseLogo className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-semibold text-primary">Eco Vision</span>
          </div>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Eco Vision System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
