"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { askQuestion } from './actions';
import { Loader2, Sparkles, Send, CheckCircle, Clock } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { expertQuestions } from '@/lib/placeholder-data';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  question: z
    .string()
    .min(10, 'Your question should be at least 10 characters long.')
    .max(500, 'Your question must not be longer than 500 characters.'),
});

export default function AskAnExpertPage() {
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAskForm, setShowAskForm] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { question: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResponse(null);
    try {
      const result = await askQuestion({ question: values.question });
      setResponse(result.answer);
      setShowAskForm(false);
    } catch (error) {
      setResponse('Sorry, something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-5xl">
       <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Expert Q&A
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Get answers from agricultural experts and connect with experienced farmers.
        </p>
      </div>

        {!showAskForm && (
            <div className="text-center mb-12">
                <Button size="lg" onClick={() => setShowAskForm(true)}>
                    <Send className="mr-2 h-5 w-5" />
                    Ask a Question
                </Button>
            </div>
        )}

      {showAskForm && (
        <Card className="mb-12 shadow-lg rounded-lg">
            <CardHeader className="p-8">
            <CardTitle className="font-headline text-3xl">Submit Your Question</CardTitle>
            <CardDescription className="pt-2 text-base">
                Enter your question below. Our system will first check for existing answers. If none are found, your question will be routed to an agricultural expert.
            </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="question"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-lg">Your Question</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="e.g., What is the best way to manage aphids on tomato plants organically?"
                            className="min-h-[150px] text-base"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <div className='flex gap-2'>
                    <Button type="submit" disabled={isLoading} size="lg">
                        {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Getting Answer...
                        </>
                        ) : (
                        <>
                            <Sparkles className="mr-2 h-5 w-5" />
                            Ask AI
                        </>
                        )}
                    </Button>
                    <Button variant="ghost" onClick={() => setShowAskForm(false)}>Cancel</Button>
                </div>

                </form>
            </Form>
            </CardContent>
        </Card>
      )}
      
      {(isLoading || response) && (
        <Card className="mt-12 shadow-lg rounded-lg">
            <CardHeader className="p-8">
                <CardTitle className="font-headline flex items-center gap-3 text-3xl">
                    <Sparkles className="w-7 h-7 text-primary"/>
                    AI Generated Response
                </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
                {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                    </div>
                ): (
                    <div className="prose prose-lg max-w-none text-foreground font-body">
                        {response}
                    </div>
                )}
            </CardContent>
        </Card>
      )}

      <div className="mt-16">
        <h2 className="text-3xl font-headline font-bold mb-8 text-center">Previously Asked Questions</h2>
         <div className="space-y-6">
            {expertQuestions.map((q) => (
              <Link key={q.id} href="#">
                <Card className="hover:shadow-lg transition-shadow duration-300 rounded-lg group">
                    <CardContent className="p-6 flex items-center gap-6">
                        <div className="flex-grow">
                            <Badge variant="secondary" className="mb-2">{q.category}</Badge>
                            <p className="text-lg font-headline font-bold text-foreground group-hover:text-primary transition-colors">{q.title}</p>
                            <p className="text-sm text-muted-foreground mt-1">Asked by {q.asker}</p>
                        </div>
                        <div className="flex items-center gap-6 text-muted-foreground">
                            <span>{q.answers} Answers</span>
                            {q.status === 'Answered' ? (
                                <Badge variant="outline" className='text-green-600 border-green-600 bg-green-50'>
                                    <CheckCircle className="w-4 h-4 mr-2"/>
                                    Answered
                                </Badge>
                            ) : (
                                <Badge variant="outline" className='text-orange-600 border-orange-600 bg-orange-50'>
                                    <Clock className="w-4 h-4 mr-2"/>
                                    Open
                                </Badge>
                            )}
                        </div>
                    </CardContent>
                </Card>
              </Link>
            ))}
        </div>
      </div>


    </div>
  );
}
