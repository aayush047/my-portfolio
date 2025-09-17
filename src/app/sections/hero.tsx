import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { aayushData } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Github, Linkedin } from "lucide-react";

export function Hero() {
  const profilePic = PlaceHolderImages.find((img) => img.id === "8");
  return (
    <section id="about" className="w-full">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6 lg:gap-12">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {aayushData.name}
          </h1>
          <h2 className="mt-2 text-2xl font-medium text-primary md:text-3xl">
            {aayushData.title}
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            {aayushData.about}
          </p>
          <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">Contact Me <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <div className="flex justify-center gap-2">
                <Button asChild variant="outline" size="lg">
                    <Link href="https://github.com/aayushpatidar" target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-5 w-5" /> GitHub
                    </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                    <Link href="https://linkedin.com/in/aayush-patidar" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="mr-2 h-5 w-5" /> LinkedIn
                    </Link>
                </Button>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
            {profilePic && (
                <Image
                src={profilePic.imageUrl}
                alt={aayushData.name}
                width={400}
                height={400}
                className="rounded-full object-cover shadow-lg"
                data-ai-hint={profilePic.imageHint}
                priority
                />
            )}
        </div>
      </div>
    </section>
  );
}
