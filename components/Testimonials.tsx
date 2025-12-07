import React from 'react';
import { Quote, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Testimonials: React.FC = () => {
  const { content } = useLanguage();
  const testimonials = content.testimonials.items;

  return (
    <section id="testimonials" className="py-20 bg-primary-700 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
             <h4 className="text-primary-200 font-bold uppercase tracking-widest text-sm mb-2">{content.testimonials.sectionTitle}</h4>
             <h2 className="font-serif text-3xl md:text-4xl font-bold">{content.testimonials.headline}</h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-8 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <RevealOnScroll key={testimonial.id} delay={index * 100}>
              <div 
                className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 flex flex-col h-full"
              >
                <Quote className="w-10 h-10 text-primary-300 mb-6 shrink-0" />
                
                <div className="flex-grow">
                  <p className="text-lg md:text-xl font-serif italic text-white/90 leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-primary-200 text-sm">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-1">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                     ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};