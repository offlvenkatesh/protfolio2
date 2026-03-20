import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-highest/20 mt-32 py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-2xl font-semibold">Venkatesh.</h2>
          <p className="text-primary/60 text-sm">
            © {new Date().getFullYear()} THE CURATED GALLERY. All rights reserved.
          </p>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="#" className="text-primary/60 hover:text-action transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link href="#" className="text-primary/60 hover:text-action transition-colors">
            <Twitter className="w-5 h-5" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link href="#" className="text-primary/60 hover:text-action transition-colors">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
