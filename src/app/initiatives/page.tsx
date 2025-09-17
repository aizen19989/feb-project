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
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Farming Initiatives
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Discover a wide range of programs, grants, and subsidies designed to
          support farmers and promote sustainable agriculture.
        </p>
      </div>
      <div className="space-y-10">
        {initiatives.map((initiative) => {
          const image = PlaceHolderImages.find((img) => img.id === initiative.imageId);
          return (
            <Card key={initiative.id} className="w-full overflow-hidden transition-all duration-300 hover:shadow-2xl md:flex rounded-xl transform hover:-translate-y-2">
              {image && (
                <div className="relative md:w-2/5 h-64 md:h-auto">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <div className="md:w-3/5 flex flex-col justify-between">
                <CardHeader className="p-8">
                  <CardTitle className="font-headline text-3xl">{initiative.title}</CardTitle>
                  <CardDescription className="text-base text-muted-foreground pt-2">
                    Offered by: {initiative.organization}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-foreground text-base">{initiative.description}</p>
                </CardContent>
                <div className="p-8 pt-0">
                    <Button variant="outline" size="lg">Learn More</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
