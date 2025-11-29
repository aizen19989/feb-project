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
  GitBranch,
  HelpingHand,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    title: 'Educational Content',
    description: 'Access articles and guides on modern farming techniques to improve your yield and sustainability.',
    href: '/articles',
  },
  {
    icon: <HelpingHand className="w-10 h-10 text-primary" />,
    title: 'Expert Guidance',
    description: 'Get personalized advice from agricultural experts and seasoned farmers.',
    href: '/ask-an-expert',
  },
  {
    icon: <GitBranch className="w-10 h-10 text-primary" />,
    title: 'Market Connections',
    description: 'Connect with suppliers, distributors, and retailers to expand your business network.',
    href: '/connections',
  },
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: 'Community Support',
    description: 'Join discussions, share knowledge, and learn from a vibrant community of your peers.',
    href: '/forum',
  },
];

const stats = [
    { value: "10,000+", label: "Farmers" },
    { value: "500+", label: "Experts" },
    { value: "1,000+", label: "Articles" },
]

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
        className="w-full relative h-[500px] md:h-[600px] rounded-lg overflow-hidden"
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col items-center justify-center text-center p-8">
          <motion.h1 
            className="text-4xl md:text-6xl font-headline font-bold text-white shadow-lg mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Empowering Farmers Through Knowledge & Connection
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-200 max-w-3xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Access expert advice, educational resources, and connect with agricultural sectors.
          </motion.p>
          <motion.div 
            className="mt-8 flex gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button asChild size="lg">
              <Link href="/articles">Explore Resources</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/forum">Join Community</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <section className="w-full max-w-7xl my-24">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
                <Link href={feature.href} className="h-full block">
                    <Card className="h-full hover:shadow-xl transition-shadow duration-300 rounded-lg overflow-hidden text-center group cursor-pointer">
                    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
                        <CardHeader className="p-8">
                        <div className="flex justify-center mb-4">
                            {feature.icon}
                        </div>
                        <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">
                            {feature.title}
                        </CardTitle>
                        <CardDescription className="text-base pt-2">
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

      <section className="w-full my-24 bg-muted py-20">
        <div className="container mx-auto max-w-7xl">
            <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
            >
                {stats.map((stat) => (
                    <motion.div key={stat.label} variants={itemVariants}>
                        <h3 className="text-5xl font-headline font-bold text-primary">{stat.value}</h3>
                        <p className="text-xl text-muted-foreground mt-2">{stat.label}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

    </div>
  );
}
