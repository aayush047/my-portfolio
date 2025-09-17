// All sections are now combined into this single file for a simpler structure.
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight, Github, Linkedin, ExternalLink, Bot, Loader2, Sparkles, Send } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { aayushData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { generateProjectRecommendation, sendContactEmail } from '@/ai/flows';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AayushLogo, ReactIcon, NodeJsIcon, ExpressIcon, MongoDbIcon } from '@/components/icons';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

// Sub-components are defined here for clarity within the single file.

function Header() {
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled || isOpen ? 'bg-background/80 shadow-lg backdrop-blur-xl' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <AayushLogo className="h-10 w-10 text-primary" />
          <span className="font-headline text-xl font-bold text-foreground">Aayush Patidar</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:scale-110"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm pb-4">
          <nav className="flex flex-col items-center gap-6 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const profilePic = PlaceHolderImages.find((img) => img.id === '8');
  return (
    <section id="about" className="w-full">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6 lg:gap-12">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {aayushData.name}
          </h1>
          <h2 className="mt-2 text-2xl font-medium text-primary md:text-3xl">{aayushData.title}</h2>
          <p className="mt-4 max-w-md text-muted-foreground">{aayushData.about}</p>
          <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">
                Contact Me <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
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

function Skills() {
  const { skills } = aayushData;
  return (
    <section id="skills" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Technical Skills</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            The technologies I use to build modern web applications.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="flex flex-col items-center justify-center p-6 text-center transition-all hover:shadow-md hover:-translate-y-1"
            >
              <skill.icon className="h-12 w-12 text-primary" />
              <p className="mt-4 font-semibold">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const { projects } = aayushData;
  const getImage = (id) => PlaceHolderImages.find((img) => img.id === id);

  return (
    <section id="projects">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Projects</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">A selection of my work. See what I've been building.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => {
            const imageData = getImage(project.image);
            return (
              <Card key={project.id} className="overflow-hidden transition-all hover:shadow-lg">
                {imageData && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={imageData.imageUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      data-ai-hint={imageData.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button asChild variant="outline">
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Link>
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

function AiRecommender() {
  const [recommendation, setRecommendation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const projectsString = aayushData.projects.map((p) => `${p.title}: ${p.description}`).join('\n');
      const result = await generateProjectRecommendation({
        about: aayushData.about,
        skills: aayushData.skills.map((s) => s.name).join(', '),
        projects: projectsString,
      });
      setRecommendation(result);
    } catch (e) {
      console.error(e);
      setError('Failed to generate recommendation. The AI model might be busy. Please try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-recommender" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">AI Project Recommender</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Curious what I should build next? Click the button below to get an AI-powered project suggestion based on my
            portfolio.
          </p>
        </div>
        <div className="mt-12 flex flex-col items-center gap-6">
          <Button size="lg" onClick={handleGenerate} disabled={isLoading} className="group">
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:scale-125" />
            )}
            Generate a Project Idea
          </Button>
          {error && (
            <Alert variant="destructive" className="max-w-xl">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {recommendation && (
            <Card className="w-full max-w-2xl animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-background">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Project Recommendation</CardTitle>
                  <CardDescription>Here is a personalized project idea for Aayush:</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{recommendation.recommendation}</h3>
                  </div>
                  <div>
                    <h4 className="font-semibold text-muted-foreground">Reasoning:</h4>
                    <p className="mt-1 text-sm text-foreground/80">{recommendation.reasoning}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { testimonials } = aayushData;
  return (
    <section id="testimonials">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Others Say</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Endorsements from previous clients and collaborators.
          </p>
        </div>
        <div className="mt-12">
          <Carousel opts={{ align: 'start', loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <Avatar>
                          <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.author}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground/80">"{testimonial.text}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const { blogPosts } = aayushData;
  const getImage = (id) => PlaceHolderImages.find((img) => img.id === id);

  return (
    <section id="blog" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">From My Blog</h2>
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
                    <Link href="#">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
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

function Contact() {
  const formSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Please enter a valid email address.'),
    message: z.string().min(10, 'Message must be at least 10 characters.'),
  });

  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  async function onSubmit(values) {
    setIsSubmitting(true);
    try {
      const result = await sendContactEmail(values);
      if (result.success) {
        toast({
          title: 'Message Sent! ✅',
          description: "Thanks for reaching out. I'll get back to you soon.",
        });
        form.reset();
      } else {
        throw new Error('Flow returned success: false');
      }
    } catch (error) {
      console.error('Failed to send email:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem sending your message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get In Touch</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Have a project in mind or just want to say hello? Drop me a line.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
          <div className="rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl bg-card/50 backdrop-blur-sm transform-gpu hover:-translate-y-2 [transform-style:preserve-3d] hover:[transform:rotateX(10deg)_translateY(-0.5rem)]">
            <Card className="border-0 shadow-none bg-transparent">
              <CardHeader>
                <CardTitle>Contact Me</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} className="bg-background/50" />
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
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your.email@example.com" {...field} className="bg-background/50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Your message..." {...field} className="bg-background/50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="w-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="mr-2 h-4 w-4" />
                      )}
                      Send Message
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-background to-card text-card-foreground shadow-inner">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row md:px-6">
        <div className="flex items-center gap-3">
          <AayushLogo className="h-10 w-10 text-primary" />
          <div>
            <p className="text-lg font-semibold">Aayush Patidar</p>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <Link
            href="https://github.com/aayushpatidar"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-300 hover:text-foreground hover:scale-125 hover:-translate-y-1"
          >
            <Github className="h-6 w-6" />
          </Link>
          <Link
            href="https://linkedin.com/in/aayush-patidar"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-300 hover:text-foreground hover:scale-125 hover:-translate-y-1"
          >
            <Linkedin className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Skills />
        <Projects />
        <AiRecommender />
        <Testimonials />
        <Blog />
        <Separator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

    