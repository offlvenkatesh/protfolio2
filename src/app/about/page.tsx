"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col gap-32 pb-24 pt-12">
      {/* Intro Section */}
      <AnimatedSection>
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          <div className="md:col-span-5">
            <h1 className="font-serif text-5xl md:text-6xl font-medium leading-tight tracking-tight sticky top-32">
              Designing with Intentional Asymmetry.
            </h1>
          </div>
          <div className="md:col-span-7 flex flex-col gap-8 text-lg text-primary/80 leading-relaxed pt-2 md:pt-4">
            <p>
              My practice sits at the intersection of stringent engineering logic and 
              expressive visual design. I believe that products should not only function 
              seamlessly but also evoke a tactile, premium feel through micro-interactions 
              and precise typography.
            </p>
            <p>
              I reject the "template" look in favor of curated experiences. By treating the 
              screen as a canvas and employing deep tonal layering, I aim to create 
              digital environments that act as sophisticated galleries for your content.
            </p>
            <div className="pt-8">
              <Link href="/contact" className="inline-flex items-center gap-2 text-action font-medium hover:underline underline-offset-4 transition-all">
                Let's build something <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
      
      {/* Experience Timeline */}
      <AnimatedSection delay={0.1}>
        <div className="grid md:grid-cols-12 gap-8 md:gap-16">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl mb-4 md:mb-0 text-primary/80">Experience</h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-16 relative">
             <div className="absolute left-[3px] top-2 bottom-0 w-[1px] bg-surface-highest hidden sm:block" />
             
             {[
               { role: "Senior Frontend Engineer", company: "Studio Minimal", year: "2022 - Present", desc: "Leading a team of 4 engineers in developing high-end e-commerce solutions using Next.js and Framer Motion." },
               { role: "Interaction Designer", company: "Elevate Agency", year: "2019 - 2022", desc: "Spearheaded the redesign of core SaaS products, focusing on accessibility and seamless animations." },
               { role: "Web Developer", company: "Freelance", year: "2017 - 2019", desc: "Delivered distinct portfolio websites for artists, architects, and boutique brands." }
             ].map((job, i) => (
               <div key={i} className="relative sm:pl-12 group">
                 <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-surface-highest group-hover:bg-action transition-colors hidden sm:block" />
                 <span className="text-sm font-bold text-action tracking-wider uppercase mb-2 block">{job.year}</span>
                 <h3 className="font-serif text-2xl font-medium mb-1">{job.role}</h3>
                 <span className="text-md text-primary/60 block mb-4">{job.company}</span>
                 <p className="text-primary/70 leading-relaxed max-w-xl">{job.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
