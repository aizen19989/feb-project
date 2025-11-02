"use client";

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
import { motion } from 'framer-motion';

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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};


export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <div className="flex flex-col items-center">
      <motion.section 
        className="w-full relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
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
          <motion.h1 
            className="text-4xl md:text-6xl font-headline font-bold text-white shadow-2xl mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Welcome to AgriConnect
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-200 max-w-3xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Sowing the seeds of knowledge and community to cultivate a
            brighter future for farming.
          </motion.p>
          <motion.div 
            className="mt-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button asChild size="lg">
              <Link href="/articles">Explore Content</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <section className="w-full max-w-7xl my-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-semibold">Our Mission</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            To empower farmers and inspire a new generation by providing access to
            vital resources, expert knowledge, and a supportive community.
          </p>
        </div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Link href={feature.href} className="group">
                <Card className="h-full hover:shadow-2xl transition-shadow duration-300 rounded-xl overflow-hidden">
                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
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
                  </motion.div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
