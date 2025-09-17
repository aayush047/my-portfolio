import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { AayushLogo } from "./icons";

export function Footer() {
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
