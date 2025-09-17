import { aayushData } from "@/lib/data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function Skills() {
  const { skills } = aayushData;

  return (
    <section id="skills" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Technical Skills
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            The technologies I use to build modern web applications.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => (
            <Card key={skill.name} className="flex flex-col items-center justify-center p-6 text-center transition-all hover:shadow-md hover:-translate-y-1">
              <skill.icon className="h-12 w-12 text-primary" />
              <p className="mt-4 font-semibold">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
