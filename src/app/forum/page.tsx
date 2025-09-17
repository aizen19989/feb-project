import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { forumTopics } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { MessageCircle, Plus } from 'lucide-react';

export default function ForumPage() {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">
            Community Forum
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Join the conversation, share your knowledge, and learn from your peers.
            </p>
        </div>
        <Button>
            <Plus className="w-4 h-4 mr-2" />
            Start a New Topic
        </Button>
      </div>

      <div className="space-y-6">
        {forumTopics.map((topic) => {
          const image = PlaceHolderImages.find((img) => img.id === topic.imageId);
          return (
            <Link href="#" key={topic.id} className="block group">
              <Card className="flex flex-col md:flex-row items-center transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                {image && (
                  <div className="relative w-full md:w-32 h-32 md:h-full flex-shrink-0">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover md:rounded-l-lg md:rounded-r-none rounded-t-lg"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader className="flex-grow">
                  <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                    {topic.title}
                  </CardTitle>
                   <p className="text-sm text-muted-foreground pt-1">
                    Started by <span className="font-semibold text-foreground">{topic.author}</span>
                  </p>
                </CardHeader>
                <CardContent className="flex items-center gap-6 text-sm text-muted-foreground p-6 pt-0 md:pt-6">
                    <div className='flex items-center gap-2'>
                        <MessageCircle className='w-4 h-4' />
                        <span>{topic.replies} Replies</span>
                    </div>
                    <span>Last reply {topic.lastReply}</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
