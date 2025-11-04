"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { connections } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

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


export default function ConnectionsPage() {
    const categories = Array.from(new Set(connections.map(c => c.type)));

  return (
    <div className="container mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Sector Connections
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
         Connect with agricultural sectors, suppliers, buyers, and service providers.
        </p>
      </div>

      <div className="space-y-16">
        {categories.map(category => (
            <div key={category}>
                <h2 className="text-3xl font-headline font-bold mb-8">{category}</h2>
                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {connections.filter(c => c.type === category).map((connection) => {
                    const image = PlaceHolderImages.find((img) => img.id === connection.imageId);
                    return (
                        <motion.div key={connection.id} variants={itemVariants}>
                        <Card className="flex flex-col overflow-hidden group hover:shadow-lg transition-shadow duration-300 rounded-lg h-full">
                            {image && (
                                <div className="relative h-48 w-full">
                                <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={image.imageHint}
                                />
                                </div>
                            )}
                            <CardHeader className="p-6">
                                <CardTitle className="font-headline text-2xl">{connection.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow p-6 pt-0">
                                <p className="text-muted-foreground">{connection.description}</p>
                            </CardContent>
                            <div className="p-6 pt-0 mt-auto">
                                <Button asChild variant="outline" className="w-full">
                                <a href="#" target="_blank" rel="noopener noreferrer">
                                    Contact <ArrowUpRight className="w-4 h-4 ml-2" />
                                </a>
                                </Button>
                            </div>
                        </Card>
                        </motion.div>
                    );
                    })}
                </motion.div>
            </div>
        ))}
      </div>
    </div>
  );
}
