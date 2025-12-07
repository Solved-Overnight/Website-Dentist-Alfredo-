import React from 'react';
import { Award, Users, GraduationCap, Instagram } from 'lucide-react';
import { DOCTOR_NAME, INSTAGRAM_FOLLOWERS, INSTAGRAM_HANDLE } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const About: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Stats/Image Side */}
          <div className="w-full md:w-1/3 space-y-6">
             <RevealOnScroll>
               <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center text-white mb-4 shadow-lg shadow-pink-500/30">
                    <Instagram className="w-10 h-10" />
                  </div>
                  <h3 className="font-bold text-2xl text-slate-900">{INSTAGRAM_FOLLOWERS}</h3>
                  <p className="text-slate-500 mb-4">{content.about.followersLabel}</p>
                  <a 
                    href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`}
                    target="_blank" 
                    rel="noreferrer"
                    className="text-primary-600 font-medium hover:underline"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
               </div>
             </RevealOnScroll>
             
             <RevealOnScroll delay={150}>
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-primary-50 p-6 rounded-2xl text-center">
                   <h4 className="font-bold text-3xl text-primary-600 mb-1">{content.about.stats.exp.value}</h4>
                   <p className="text-xs font-semibold text-primary-800 uppercase">{content.about.stats.exp.label}</p>
                 </div>
                 <div className="bg-secondary-50 p-6 rounded-2xl text-center">
                   <h4 className="font-bold text-3xl text-secondary-600 mb-1">{content.about.stats.smiles.value}</h4>
                   <p className="text-xs font-semibold text-secondary-800 uppercase">{content.about.stats.smiles.label}</p>
                 </div>
               </div>
             </RevealOnScroll>
          </div>

          {/* Text Content */}
          <div className="flex-1">
            <RevealOnScroll delay={200}>
              <h4 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-2">{content.about.sectionTitle}</h4>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {content.about.headline}
              </h2>
            </RevealOnScroll>
            
            <div className="space-y-4 text-slate-600 leading-relaxed">
              {content.about.bio.map((paragraph, index) => (
                <RevealOnScroll key={index} delay={300 + (index * 50)}>
                  <p>{paragraph}</p>
                </RevealOnScroll>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              <RevealOnScroll delay={500}>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-primary-500" />
                  <span className="text-slate-700 font-medium">{content.about.credentials[0]}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-primary-500" />
                  <span className="text-slate-700 font-medium">{content.about.credentials[1]}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary-500" />
                  <span className="text-slate-700 font-medium">{content.about.credentials[2]}</span>
                </div>
              </RevealOnScroll>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};