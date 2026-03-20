"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import React, { useState } from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock simulation
    setTimeout(() => setIsSubmitting(false), 1500);
  };

  return (
    <div className="flex flex-col gap-16 pb-24 pt-12 min-h-[80vh]">
      <AnimatedSection>
        <div className="grid md:grid-cols-12 gap-12 md:gap-24">
          <div className="md:col-span-5 flex flex-col gap-8">
            <h1 className="font-serif text-5xl md:text-7xl font-medium tracking-tight">
              Say Hello.
            </h1>
            <p className="text-lg text-primary/70 leading-relaxed pt-2">
              I'm always open to discussing product design work or partnership opportunities.
            </p>
            
            <div className="pt-8 flex flex-col gap-6">
              <div className="flex items-center gap-4 text-primary/80">
                <Mail className="w-5 h-5 text-action" />
                <a href="mailto:hello@example.com" className="hover:text-action transition-colors">hello@example.com</a>
              </div>
              <div className="flex items-center gap-4 text-primary/80">
                <MapPin className="w-5 h-5 text-action" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-7 pt-4 md:pt-0">
             <form onSubmit={handleSubmit} className="flex flex-col gap-10">
               <div className="relative group">
                 <input 
                   type="text" 
                   id="name" 
                   required
                   placeholder="Your Name"
                   className="w-full bg-transparent border-b border-outline-variant py-4 text-lg focus:outline-none focus:border-action transition-colors peer placeholder-transparent"
                 />
                 <label htmlFor="name" className="absolute left-0 -top-3.5 text-sm text-primary/50 transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-action">
                   Your Name
                 </label>
               </div>
               
               <div className="relative group">
                 <input 
                   type="email" 
                   id="email" 
                   required
                   placeholder="Your Email"
                   className="w-full bg-transparent border-b border-outline-variant py-4 text-lg focus:outline-none focus:border-action transition-colors peer placeholder-transparent"
                 />
                 <label htmlFor="email" className="absolute left-0 -top-3.5 text-sm text-primary/50 transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-action">
                   Your Email
                 </label>
               </div>
               
               <div className="relative group pt-4">
                 <textarea 
                   id="message" 
                   rows={4}
                   required
                   placeholder="Tell me about your project"
                   className="w-full bg-transparent border-b border-outline-variant py-4 text-lg focus:outline-none focus:border-action transition-colors peer placeholder-transparent resize-none"
                 />
                 <label htmlFor="message" className="absolute left-0 top-0 text-sm text-primary/50 transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-8 peer-focus:top-0 peer-focus:text-sm peer-focus:text-action">
                   Tell me about your project
                 </label>
               </div>
               
               <div>
                  <button 
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-3 bg-primary text-surface font-medium px-8 py-4 rounded hover:bg-action hover:text-white disabled:opacity-70 transition-all"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
               </div>
             </form>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
