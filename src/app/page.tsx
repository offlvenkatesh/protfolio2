import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-24 pt-12">
      {/* Hero Section */}
      <AnimatedSection className="max-w-3xl">
        <h1 className="font-serif text-5xl md:text-7xl font-medium leading-tight tracking-tight mb-8">
          Venkatesh builds high-fidelity experiences.
        </h1>
        <p className="text-lg md:text-xl text-primary/70 mb-10 max-w-2xl leading-relaxed font-sans">
          Transforming complex problems into elegant digital solutions. Specializing in interaction design and full-stack development to create narratives that resonate with users and drive engagement.
        </p>
        <div className="flex flex-wrap gap-6 items-center">
          <Link href="/work" className="inline-flex items-center justify-center gap-2 bg-primary text-surface px-8 py-4 rounded-md hover:bg-action hover:text-white transition-colors font-medium">
            View Work
          </Link>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 border-b-2 border-transparent hover:border-action text-primary transition-colors font-medium pb-1">
            Let's Talk
          </Link>
        </div>
      </AnimatedSection>
      
      {/* Technical Arsenal Section */}
      <AnimatedSection delay={0.2} className="bg-surface-low rounded-3xl p-10 md:p-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl mb-4">Technical Arsenal</h2>
            <p className="text-primary/70 mb-8 max-w-md">
              Blending technical proficiency with creative intuition to build seamless digital ecosystems.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-4 font-serif text-lg">Development</h3>
              <ul className="space-y-3 text-primary/70">
                <li>React & Next.js</li>
                <li>TypeScript & Node.js</li>
                <li>Tailwind CSS & Framer</li>
                <li>PostgreSQL & Prisma</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 font-serif text-lg">Methodologies</h3>
              <ul className="space-y-3 text-primary/70">
                <li>Agile Development</li>
                <li>Design Thinking</li>
                <li>Lean UX & UI Design</li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Featured Projects Preview */}
      <AnimatedSection delay={0.1}>
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-4xl">Selected Work</h2>
          <Link href="/work" className="hidden sm:inline-flex items-center gap-2 text-action font-medium hover:underline underline-offset-4">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Mock Project 1 */}
          <Link href="/work" className="group block">
            <div className="aspect-[4/3] bg-surface-highest rounded-2xl mb-6 overflow-hidden relative">
               <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
               <div className="w-full h-full bg-surface-low group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                 <span className="text-primary/30 font-serif italic text-xl">Project Imagery</span>
               </div>
            </div>
            <h3 className="font-serif text-2xl mb-2 group-hover:text-action transition-colors">E-Commerce Redesign</h3>
            <p className="text-primary/60">UX/UI • Next.js</p>
          </Link>
          
          {/* Mock Project 2 */}
          <Link href="/work" className="group block md:mt-20">
            <div className="aspect-[4/3] bg-surface-highest rounded-2xl mb-6 overflow-hidden relative">
               <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
               <div className="w-full h-full bg-surface-low group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                 <span className="text-primary/30 font-serif italic text-xl">Project Imagery</span>
               </div>
            </div>
            <h3 className="font-serif text-2xl mb-2 group-hover:text-action transition-colors">Fintech Dashboard</h3>
            <p className="text-primary/60">Product Design • App Router</p>
          </Link>
        </div>
        
        <div className="mt-8 sm:hidden">
          <Link href="/work" className="inline-flex items-center gap-2 text-action font-medium hover:underline underline-offset-4">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
