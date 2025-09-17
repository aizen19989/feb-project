import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { articles } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function ArticlesPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Educational Content
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore our collection of articles, guides, and best practices to
          enhance your farming knowledge.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => {
          const image = PlaceHolderImages.find((img) => img.id === article.imageId);
          return (
            <Card key={article.id} className="flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-300 rounded-xl transform hover:-translate-y-2">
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
                <CardTitle className="font-headline text-2xl">{article.title}</CardTitle>
                <CardDescription className="text-sm pt-2">
                  By {article.author} on {new Date(article.date).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                <p className="text-muted-foreground">{article.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                 <Link href="#" className="flex items-center font-semibold text-primary group-hover:underline">
                  Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
