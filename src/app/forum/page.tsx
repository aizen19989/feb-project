"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { forumTopics as allTopics } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { MessageCircle, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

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

const categories = ['All', 'General Farming', 'Crop-Specific Discussions', 'Livestock & Poultry', 'Farm Business & Economics', 'Technology & Innovation', 'Regional Forums'];

const newTopicSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  category: z.string({ required_error: 'Please select a category.' }),
  description: z.string().min(20, 'Description must be at least 20 characters long.'),
});

export default function ForumPage() {
  const [isNewTopicOpen, setIsNewTopicOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [forumTopics, setForumTopics] = useState(allTopics);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof newTopicSchema>>({
    resolver: zodResolver(newTopicSchema),
    defaultValues: { title: '', description: '' },
  });

  const handleNewTopicSubmit = (values: z.infer<typeof newTopicSchema>) => {
    const newTopic = {
      id: (forumTopics.length + 1).toString(),
      title: values.title,
      author: 'CurrentUser', // This would be dynamic in a real app
      replies: 0,
      lastReply: 'Just now',
      category: values.category,
      imageId: 'forum-new' 
    };
    setForumTopics([newTopic, ...forumTopics]);
    setIsNewTopicOpen(false);
    form.reset();
    toast({
      title: 'Success!',
      description: 'Your new topic has been created.',
      className: 'bg-green-500 text-white',
    });
  };

  const filteredTopics = activeCategory === 'All' 
    ? forumTopics 
    : forumTopics.filter(topic => topic.category === activeCategory);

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
        <Button size="lg" onClick={() => setIsNewTopicOpen(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Start a New Topic
        </Button>
      </div>

      <div className='flex flex-wrap gap-2 mb-12'>
        {categories.map(cat => (
            <Button 
                key={cat} 
                variant={activeCategory === cat ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat)}
            >
                {cat}
            </Button>
        ))}
      </div>

      <motion.div 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredTopics.map((topic) => (
            <motion.div key={topic.id} variants={itemVariants}>
              <Link href={`/forum/${topic.id}`} className="block group">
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

      <Dialog open={isNewTopicOpen} onOpenChange={setIsNewTopicOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleNewTopicSubmit)}>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Start a New Topic</DialogTitle>
                <DialogDescription>
                  Share your question or idea with the community. Fill out the details below.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Best practices for organic tomato farming" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category for your topic" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.filter(c => c !== 'All').map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Provide more details about your topic..."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="ghost">Cancel</Button>
                </DialogClose>
                <Button type="submit">Create Topic</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
