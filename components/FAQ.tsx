import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const FAQ: React.FC = () => {
  const { content } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          
          {/* Header / Side Info */}
          <div className="md:w-1/3">
            <RevealOnScroll>
              <h4 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-2">
                {content.faq.sectionTitle}
              </h4>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {content.faq.headline}
              </h2>
            </RevealOnScroll>
            
            <RevealOnScroll delay={150}>
              <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100">
                <HelpCircle className="w-8 h-8 text-primary-500 mb-4" />
                <p className="text-slate-700 font-medium mb-2">
                  {content.language === 'PT' ? 'Ainda tem dúvidas?' : 'Still have questions?'}
                </p>
                <p className="text-slate-600 text-sm mb-4">
                  {content.language === 'PT' 
                    ? 'Entre em contato pelo WhatsApp e nossa equipe irá te ajudar.' 
                    : 'Contact us via WhatsApp and our team will help you.'}
                </p>
                <a 
                  href="#contact" 
                  className="text-primary-600 font-bold text-sm hover:underline"
                >
                  {content.language === 'PT' ? 'Fale Conosco' : 'Contact Us'} &rarr;
                </a>
              </div>
            </RevealOnScroll>
          </div>

          {/* Accordion Questions */}
          <div className="flex-1 space-y-4">
            {content.faq.items.map((item, index) => (
              <RevealOnScroll key={index} delay={index * 50}>
                <div 
                  className={`border rounded-xl transition-all duration-300 ${
                    openIndex === index 
                      ? 'border-primary-200 bg-primary-50/30 shadow-sm' 
                      : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  >
                    <span className={`font-serif font-bold text-lg ${
                      openIndex === index ? 'text-primary-700' : 'text-slate-800'
                    }`}>
                      {item.question}
                    </span>
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-primary-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-5 pt-0 text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};