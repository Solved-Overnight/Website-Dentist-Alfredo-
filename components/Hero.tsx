import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';
import { DOCTOR_NAME } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Hero: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-100/40 to-transparent hidden lg:block" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold uppercase tracking-wide mb-6">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                {content.hero.tag}
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={100}>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                {content.hero.titleStart}<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">
                  {content.hero.titleEnd}
                </span>
              </h1>
            </RevealOnScroll>
            
            <RevealOnScroll delay={200}>
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {DOCTOR_NAME}, {content.doctorSubtitle}. {content.hero.description}
              </p>
            </RevealOnScroll>
            
            <RevealOnScroll delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button onClick={() => window.location.href='#booking'}>
                  {content.hero.cta}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" onClick={() => window.location.href='#services'}>
                  {content.hero.secondaryCta}
                </Button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
                {content.hero.badges.map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary-500" />
                    {badge}
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <RevealOnScroll delay={200}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary-900/10 aspect-[4/5] lg:aspect-square">
                {/* Professional Doctor Photo */}
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80" 
                  alt="Dr. João Alfredo" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                {/* 
                   Increased bottom padding (pb-28) to ensure the text 
                   is clearly visible above the floating experience card 
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent flex items-end p-8 pb-28 md:pb-32">
                  <div className="text-white">
                    <p className="font-serif font-bold text-2xl">{DOCTOR_NAME}</p>
                    <p className="text-white/80">{content.doctorTitle}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-xl shadow-xl hidden md:flex items-center gap-4 animate-bounce duration-[3000ms]">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">{content.hero.experienceCard.label}</p>
                <p className="font-bold text-slate-900">{content.hero.experienceCard.value}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};