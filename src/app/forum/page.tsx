"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { forumTopics } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { MessageCircle, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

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

export default function ForumPage() {
  const categories = ['General Farming', 'Crop-Specific Discussions', 'Livestock & Poultry', 'Farm Business & Economics', 'Technology & Innovation', 'Regional Forums'];

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">
            Community Forum
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Join the conversation, share your knowledge, and learn from your peers.
            </p>
        </div>
        <Button size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Start a New Topic
        </Button>
      </div>

      <div className='flex flex-wrap gap-2 mb-12'>
        {categories.map(cat => (
            <Button key={cat} variant="outline">{cat}</Button>
        ))}
      </div>

      <motion.div 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {forumTopics.map((topic) => (
            <motion.div key={topic.id} variants={itemVariants}>
              <Link href="#" className="block group">
                <Card className="hover:shadow-lg transition-shadow duration-300 rounded-lg">
                    <CardContent className="p-6 flex items-center gap-6">
                        <div className="flex-grow">
                            <Badge variant="secondary" className="mb-2">{topic.category}</Badge>
                            <p className="text-lg font-headline font-bold text-foreground group-hover:text-primary transition-colors">{topic.title}</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Started by <span className="font-semibold text-foreground">{topic.author}</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-6 text-muted-foreground text-sm flex-shrink-0">
                            <div className='flex items-center gap-2'>
                                <MessageCircle className='w-4 h-4' />
                                <span>{topic.replies} Replies</span>
                            </div>
                            <span>Last reply {topic.lastReply}</span>
                        </div>
                    </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
      </motion.div>
    </div>
  );
}
