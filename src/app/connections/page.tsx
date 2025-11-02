"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
  return (
    <div className="container mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Sector Connections
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Build your network by connecting with key players in the agricultural supply chain.
        </p>
      </div>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {connections.map((connection) => {
          const image = PlaceHolderImages.find((img) => img.id === connection.imageId);
          return (
            <motion.div key={connection.id} variants={itemVariants}>
              <Card className="flex flex-col overflow-hidden group hover:shadow-2xl transition-shadow duration-300 rounded-xl h-full">
                <motion.div whileHover={{ scale: 1.03 }} className="h-full flex flex-col">
                  {image && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader className="p-6">
                    <Badge variant="secondary" className="w-fit mb-2 text-sm">{connection.type}</Badge>
                    <CardTitle className="font-headline text-2xl">{connection.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-6 pt-0">
                    <p className="text-muted-foreground">{connection.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-auto">
                    <Button asChild variant="outline" className="w-full">
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        Contact <ArrowUpRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardFooter>
                </motion.div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
