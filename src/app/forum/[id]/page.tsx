
'use client';

import { forumTopics } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const replies = [
    { id: 1, author: 'AgriExpert', avatar: 'https://picsum.photos/seed/expert-1/40/40', text: 'This is a great question. For drought resistance, I would recommend looking into sorghum and millet varieties. They have deep root systems and are well-adapted to arid conditions. Certain maize hybrids have also shown good performance.', time: '1 hour ago' },
    { id: 2, author: 'FarmerJane', avatar: 'https://picsum.photos/seed/farmer-j/40/40', text: 'I had success with a specific variety of drought-tolerant wheat last season. Happy to share the supplier details if anyone is interested.', time: '45 minutes ago' },
];

export default function ForumTopicPage({ params }: { params: { id: string } }) {
  const topic = forumTopics.find((t) => t.id === params.id);

  if (!topic) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl">
      <Link href="/forum" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Forum
      </Link>
      
      <Card className="mb-8">
        <CardHeader>
          <Badge variant="secondary" className="w-fit mb-4">{topic.category}</Badge>
          <CardTitle className="text-3xl font-headline">{topic.title}</CardTitle>
          <div className="flex items-center gap-4 text-muted-foreground pt-2 text-sm">
            <span>Started by <span className='font-semibold text-foreground'>{topic.author}</span></span>
            <span>&bull;</span>
            <div className='flex items-center gap-2'>
                <MessageCircle className='w-4 h-4' />
                <span>{topic.replies} Replies</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <p className="text-foreground/90 leading-relaxed">This is where the original post content would go. For this demo, we're focusing on the structure. The author, {topic.author}, would have elaborated on their question or discussion point here, providing context for the community to respond to.</p>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-headline font-bold mb-6">{replies.length} Replies</h2>
        <div className="space-y-6">
            {replies.map(reply => (
                <Card key={reply.id} className="bg-muted/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-4">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={reply.avatar} alt={reply.author} />
                                <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-foreground">{reply.author}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{reply.time}</span>
                    </CardHeader>
                    <CardContent>
                        <p>{reply.text}</p>
                    </CardContent>
                </Card>
            ))}
        </div>

      <Card className="mt-12">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Add Your Reply</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Textarea placeholder="Write your reply here..." className="min-h-[120px]" />
            <Button>Post Reply</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
