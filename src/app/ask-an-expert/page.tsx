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
import { Loader2, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  question: z
    .string()
    .min(10, 'Your question should be at least 10 characters long.')
    .max(500, 'Your question must not be longer than 500 characters.'),
});

export default function AskAnExpertPage() {
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
    } catch (error) {
      setResponse('Sorry, something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl">
       <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Ask an Expert
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a question about farming? Our AI assistant and network of experts are here to help.
        </p>
      </div>

      <Card className="shadow-lg rounded-xl">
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
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || response) && (
        <Card className="mt-12 shadow-lg rounded-xl">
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
                    <div className="prose prose-lg max-w-none text-foreground dark:prose-invert">
                        {response}
                    </div>
                )}
            </CardContent>
        </Card>
      )}

    </div>
  );
}
