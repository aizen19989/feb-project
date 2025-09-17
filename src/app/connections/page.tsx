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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {connections.map((connection) => {
          const image = PlaceHolderImages.find((img) => img.id === connection.imageId);
          return (
            <Card key={connection.id} className="flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-300 rounded-xl transform hover:-translate-y-2">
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
              <CardFooter className="p-6 pt-0">
                 <Button asChild variant="outline" className="w-full">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Contact <ArrowUpRight className="w-4 h-4 ml-2" />
                  </a>
                 </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
