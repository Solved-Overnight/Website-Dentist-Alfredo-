import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Services: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-2">{content.services.sectionTitle}</h4>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4">{content.services.headline}</h2>
            <p className="text-slate-600">
              {content.services.description}
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.services.items.map((service, index) => (
            <RevealOnScroll key={service.id} delay={index * 100}>
              <div 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 h-full"
              >
                <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};