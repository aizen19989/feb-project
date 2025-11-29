"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { initiatives } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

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

const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'text-green-600 border-green-600 bg-green-50';
      case 'Coming Soon':
        return 'text-blue-600 border-blue-600 bg-blue-50';
      default:
        return 'secondary';
    }
}

const getActionButton = (status: string) => {
     switch (status) {
      case 'Active':
        return <Button size="lg">Join Program</Button>;
      case 'Coming Soon':
        return <Button size="lg" variant="secondary">Notify Me</Button>;
      default:
        return <Button size="lg" variant="outline">Learn More</Button>;
    }
}


export default function InitiativesPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Farming Initiatives
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Participate in programs designed to support and empower farmers.
        </p>
      </div>
      <motion.div 
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {initiatives.map((initiative) => (
            <motion.div key={initiative.id} variants={itemVariants}>
              <Card className="w-full overflow-hidden transition-shadow duration-300 hover:shadow-lg rounded-lg">
                    <CardHeader className="p-8 pb-0">
                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                            <CardTitle className="font-headline text-3xl">{initiative.title}</CardTitle>
                            <Badge className={getStatusBadgeColor(initiative.status)}>{initiative.status}</Badge>
                        </div>
                        <CardDescription className="text-base text-muted-foreground pt-2">
                           {initiative.duration && `Duration: ${initiative.duration}`} {initiative.participants && `• ${initiative.participants}`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-8 grid md:grid-cols-3 gap-8 items-start">
                        <div className='md:col-span-2'>
                            <p className="text-foreground text-base mb-6">{initiative.description}</p>
                            <h4 className='font-headline font-bold mb-2'>Benefits:</h4>
                            <ul className='space-y-2'>
                                {initiative.benefits.map(benefit => (
                                    <li key={benefit} className='flex items-center gap-2 text-muted-foreground'>
                                        <Check className='w-5 h-5 text-primary' />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className='flex md:justify-end items-center'>
                           {getActionButton(initiative.status)}
                        </div>
                      </CardContent>
              </Card>
            </motion.div>
          ))}
      </motion.div>
    </div>
  );
}
