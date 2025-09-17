import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/app/sections/hero";
import { Skills } from "@/app/sections/skills";
import { Projects } from "@/app/sections/projects";
import { Testimonials } from "@/app/sections/testimonials";
import { Blog } from "@/app/sections/blog";
import { Contact } from "@/app/sections/contact";
import { AiRecommender } from "@/app/sections/ai-recommender";
import { Separator } from "@/components/ui/separator";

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
