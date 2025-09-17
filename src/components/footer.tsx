import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { AayushLogo } from "./icons";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <AayushLogo className="h-8 w-8 text-primary" />
          <p className="text-sm font-semibold">Aayush Patidar</p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Aayush Patidar. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/aayushpatidar"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </Link>
          <Link
            href="https://linkedin.com/in/aayush-patidar"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
