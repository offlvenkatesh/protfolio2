"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "The Anatomy of a High-End Digital Experience",
    date: "March 15, 2024",
    category: "Design Systems",
    excerpt: "Exploring the fundamental principles behind building web interfaces that feel tactile, responsive, and ultimately premium."
  },
  {
    title: "Moving Beyond the 12-Column Grid",
    date: "February 28, 2024",
    category: "UI Architecture",
    excerpt: "Why intentional asymmetry often creates more compelling layouts than strict adherence to traditional fluid grids in modern web design."
  },
  {
    title: "Performance Meets Aesthetics in Next.js",
    date: "February 10, 2024",
    category: "Engineering",
    excerpt: "A deep dive into optimizing Framer Motion animations and complex layouts without sacrificing the initial load time of your application."
  }
];

export default function Blog() {
  return (
    <div className="flex flex-col gap-16 pb-24 pt-12">
      <AnimatedSection>
        <h1 className="font-serif text-5xl md:text-6xl font-medium tracking-tight mb-6">
          Writing
        </h1>
        <p className="text-xl text-primary/60 max-w-2xl">
          Thoughts on digital design, front-end architecture, and the intersection of form and function.
        </p>
      </AnimatedSection>
      
      <div className="flex flex-col">
        {posts.map((post, i) => (
          <AnimatedSection key={i} delay={0.1 * i} className="group border-b border-surface-highest/50 py-10 first:border-top">
            <Link href="#" className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
              <div className="md:col-span-3 text-sm font-medium text-action mt-1">
                {post.date}
              </div>
              <div className="md:col-span-8 flex flex-col gap-4">
                <h2 className="font-serif text-2xl md:text-3xl group-hover:text-action transition-colors">
                  {post.title}
                </h2>
                <div className="flex items-center gap-3">
                   <span className="text-xs font-bold text-primary/40 uppercase tracking-widest">{post.category}</span>
                </div>
                <p className="text-primary/70 pt-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="md:col-span-1 hidden md:flex justify-end mt-2">
                 <ArrowRight className="w-6 h-6 text-primary/20 group-hover:text-action group-hover:translate-x-2 transition-all" />
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
