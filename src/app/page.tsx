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
      <section className="w-full relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 md:p-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white shadow-2xl mb-4">
            Welcome to AgriConnect
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            Sowing the seeds of knowledge and community to cultivate a
            brighter future for farming.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/articles">Explore Content</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl my-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-semibold">Our Mission</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            To empower farmers and inspire a new generation by providing access to
            vital resources, expert knowledge, and a supportive community.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="group">
              <Card className="h-full hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 rounded-xl">
                <CardHeader className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-2xl">
                      {feature.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-base">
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
