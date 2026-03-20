"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Redesign",
    category: "UX/UI • Next.js",
    year: "2024",
    type: "Featured",
    link: "#"
  },
  {
    title: "Fintech Dashboard",
    category: "Product Design • App Router",
    year: "2023",
    type: "Web App",
    link: "#"
  },
  {
    title: "Creative Agency Website",
    category: "Framer Motion • React",
    year: "2023",
    type: "Marketing",
    link: "#"
  },
  {
    title: "AI Chat Interface",
    category: "LLM • Tailwind",
    year: "2022",
    type: "Experimental",
    link: "#"
  }
];

export default function Work() {
  return (
    <div className="flex flex-col gap-16 pb-24 pt-12">
      <AnimatedSection>
        <h1 className="font-serif text-5xl md:text-6xl font-medium tracking-tight mb-6">
          Selected Works
        </h1>
        <p className="text-xl text-primary/60 max-w-2xl">
          A collection of digital products and experiences crafted with precision.
        </p>
      </AnimatedSection>
      
      {/* Category filters could go here */}
      <AnimatedSection delay={0.1}>
        <div className="flex gap-4 mb-12 flex-wrap">
          <span className="px-5 py-2 rounded-full bg-primary text-surface-lowest text-sm font-medium">All Projects</span>
          <span className="px-5 py-2 rounded-full bg-action/10 text-action text-sm font-medium hover:bg-action/20 transition-colors cursor-pointer">Product Design</span>
          <span className="px-5 py-2 rounded-full bg-action/10 text-action text-sm font-medium hover:bg-action/20 transition-colors cursor-pointer">Engineering</span>
        </div>
      </AnimatedSection>

      <div className="flex flex-col gap-24">
        {projects.map((project, i) => (
          <AnimatedSection key={i} delay={0.1}>
            <Link href={project.link} className="group block">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 order-2 md:order-1">
                  <div className="aspect-[16/9] md:aspect-[4/3] bg-surface-highest rounded-2xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
                    <div className="w-full h-full bg-surface-low group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                      <span className="text-primary/30 font-serif italic text-2xl">Project Preview</span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-4 order-1 md:order-2 flex flex-col md:pl-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold text-action tracking-wider uppercase">{project.year}</span>
                    <span className="w-8 h-[1px] bg-action/30" />
                    <span className="text-xs font-bold text-primary/50 tracking-wider uppercase">{project.type}</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl mb-3 group-hover:text-action transition-colors flex items-center gap-3">
                    {project.title}
                    <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-action" />
                  </h2>
                  <p className="text-primary/60 text-lg">{project.category}</p>
                </div>
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
