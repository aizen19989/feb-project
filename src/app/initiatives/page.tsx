import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { initiatives } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function InitiativesPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Farming Initiatives
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover a wide range of programs, grants, and subsidies designed to
          support farmers and promote sustainable agriculture.
        </p>
      </div>
      <div className="space-y-8">
        {initiatives.map((initiative) => {
          const image = PlaceHolderImages.find((img) => img.id === initiative.imageId);
          return (
            <Card key={initiative.id} className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl md:flex">
              {image && (
                <div className="relative md:w-1/3 h-60 md:h-auto">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <div className="md:w-2/3 flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{initiative.title}</CardTitle>
                  <CardDescription className="text-base text-muted-foreground">
                    Offered by: {initiative.organization}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{initiative.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                    <Button variant="outline">Learn More</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
