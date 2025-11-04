"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Mail, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

const contactFormSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().optional(),
  subject: z.string({ required_error: 'Please select a subject.' }),
  message: z.string().min(50, 'Message must be at least 50 characters long.'),
});

export default function ContactUsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof contactFormSchema>) => {
    setIsLoading(true);

    // Simulate an API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real application, you would integrate an email service like EmailJS here.
    // For this demo, we'll simulate success.
    const isSuccess = true; // Change to false to test error handling

    setIsLoading(false);

    if (isSuccess) {
      toast({
        title: 'Message Sent!',
        description: "Thank you for contacting us! We'll respond within 24 hours.",
        variant: 'default',
        className: 'bg-green-500 text-white',
      });
      form.reset();
    } else {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'Please email us directly at mannataraknath450@gmail.com',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Get in Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a subject" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                              <SelectItem value="Technical Support">Technical Support</SelectItem>
                              <SelectItem value="Feedback/Suggestions">Feedback/Suggestions</SelectItem>
                              <SelectItem value="Partnership Opportunity">Partnership Opportunity</SelectItem>
                              <SelectItem value="Report an Issue">Report an Issue</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell us more..." className="min-h-[150px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} size="lg">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-8">
            <Card>
                <CardContent className="p-6 space-y-4">
                    <h3 className="font-headline font-semibold text-lg">Contact Information</h3>
                     <div className="flex items-start gap-4">
                        <Mail className="h-6 w-6 text-primary mt-1" />
                        <div>
                            <h4 className="font-semibold">Email</h4>
                            <a href="mailto:mannataraknath450@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                mannataraknath450@gmail.com
                            </a>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Clock className="h-6 w-6 text-primary mt-1" />
                        <div>
                            <h4 className="font-semibold">Response Time</h4>
                            <p className="text-muted-foreground">We typically respond within 24 hours</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Calendar className="h-6 w-6 text-primary mt-1" />
                        <div>
                            <h4 className="font-semibold">Support Hours</h4>
                            <p className="text-muted-foreground">Monday - Saturday <br /> 9:00 AM - 6:00 PM IST</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardContent className="p-6">
                    <h3 className="font-headline font-semibold text-lg mb-4">Alternative Contact</h3>
                    <p className='text-muted-foreground'>
                        Prefer email? Send us a message directly at{' '}
                        <a href="mailto:mannataraknath450@gmail.com" className="text-primary hover:underline">
                            mannataraknath450@gmail.com
                        </a> and we'll get back to you promptly.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
