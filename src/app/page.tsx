import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookOpen,
  MessagesSquare,
  Tractor,
  Users,
  Wheat,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: 'Educational Content',
    description: 'Access articles and guides on modern farming techniques.',
    href: '/articles',
  },
  {
    icon: <MessagesSquare className="w-8 h-8 text-primary" />,
    title: 'Expert Q&A',
    description: 'Get personalized advice from agricultural experts.',
    href: '/ask-an-expert',
  },
  {
    icon: <Tractor className="w-8 h-8 text-primary" />,
    title: 'Farming Initiatives',
    description: 'Discover support programs and resources available to you.',
    href: '/initiatives',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Sector Connections',
    description: 'Connect with suppliers, distributors, and retailers.',
    href: '/connections',
  },
  {
    icon: <Wheat className="w-8 h-8 text-primary" />,
    title: 'Community Forum',
    description: 'Discuss farming topics with peers and experts.',
    href: '/forum',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <div className="flex flex-col items-center">
      <section className="w-full relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white shadow-2xl mb-4">
            Welcome to AgriConnect
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground max-w-2xl">
            Sowing the seeds of knowledge and community to cultivate a
            brighter future for farming.
          </p>
          <div className="mt-6">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/articles">Explore Content</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl mt-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-semibold">Our Mission</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            To empower farmers and inspire a new generation by providing access to
            vital resources, expert knowledge, and a supportive community.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="group">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-2xl">
                      {feature.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="pt-2 text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
