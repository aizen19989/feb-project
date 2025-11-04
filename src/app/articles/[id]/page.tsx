"use client";

import { articles } from "@/lib/placeholder-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);
  const relatedArticles = articles.filter((a) => a.category === article?.category && a.id !== params.id).slice(0, 2);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === article.imageId);

  return (
    <div className="container mx-auto max-w-4xl">
      <Link href="/articles" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>
      <article>
        <Badge variant="secondary" className="mb-4">{article.category}</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{article.title}</h1>
        <div className="flex items-center gap-4 text-muted-foreground mb-8">
            <div className="flex items-center gap-3">
                <Image src="https://picsum.photos/seed/author-1/40/40" alt={article.author} width={40} height={40} className="rounded-full" />
                <span>By {article.author}</span>
            </div>
            <span>&bull;</span>
            <span>{new Date(article.date).toLocaleDateString()}</span>
        </div>
        
        {image && (
            <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8">
                <Image
                    src={image.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                />
            </div>
        )}

        <div className="prose lg:prose-xl max-w-none text-foreground font-body leading-relaxed">
            {article.fullContent.split('\n\n').map((paragraph, index) => {
                 if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="font-headline font-bold mt-8 mb-4">{paragraph.replace('### ', '')}</h3>
                 }
                 if (paragraph.startsWith('*   ')) {
                    const listItems = paragraph.split('\n').map(item => item.replace('*   ', ''));
                    return <ul key={index} className="space-y-4">{listItems.map((item, i) => <li key={i}>{item}</li>)}</ul>
                 }
                 return <p key={index}>{paragraph}</p>
            })}
        </div>
      </article>

      <div className="mt-16 pt-8 border-t">
        <h2 className="text-3xl font-headline font-bold mb-8">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedArticles.length > 0 ? relatedArticles.map((related) => {
                 const relatedImage = PlaceHolderImages.find((img) => img.id === related.imageId);
                 return (
                    <motion.div key={related.id} whileHover={{ y: -5 }}>
                        <Card className="flex flex-col overflow-hidden group hover:shadow-lg transition-shadow duration-300 rounded-lg h-full">
                            <Link href={`/articles/${related.id}`} className="flex flex-col h-full">
                            {relatedImage && (
                                <div className="relative h-48 w-full">
                                <Image
                                    src={relatedImage.imageUrl}
                                    alt={relatedImage.description}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    data-ai-hint={relatedImage.imageHint}
                                />
                                </div>
                            )}
                            <CardHeader className="p-6">
                                <CardTitle className="font-headline text-xl group-hover:text-primary">{related.title}</CardTitle>
                            </CardHeader>
                            <CardFooter className="p-6 pt-0 mt-auto">
                                <div className="flex items-center font-semibold text-primary text-sm">
                                Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                                </div>
                            </CardFooter>
                            </Link>
                        </Card>
                    </motion.div>
                 )
            }) : <p className="text-muted-foreground">No related articles found.</p>}
        </div>
      </div>
    </div>
  );
}
