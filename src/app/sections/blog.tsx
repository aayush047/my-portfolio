import { aayushData } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Blog() {
  const { blogPosts } = aayushData;

  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <section id="blog" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From My Blog
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Insights, tutorials, and thoughts on MERN stack development and beyond.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const imageData = getImage(post.image);
            return (
              <Card key={post.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                <CardHeader>
                    {imageData && (
                      <div className="aspect-video overflow-hidden rounded-md">
                        <Image
                          src={imageData.imageUrl}
                          alt={post.title}
                          width={600}
                          height={400}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          data-ai-hint={imageData.imageHint}
                        />
                      </div>
                    )}
                </CardHeader>
                <CardContent className="flex-1">
                  <CardTitle className="text-xl">{post.title}</CardTitle>
                  <CardDescription className="mt-2 text-sm">{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">{post.date}</p>
                    <Button variant="link" asChild>
                        <Link href="#">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
