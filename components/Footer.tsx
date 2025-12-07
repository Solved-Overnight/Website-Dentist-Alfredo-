import React from 'react';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { DOCTOR_NAME, INSTAGRAM_HANDLE } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { content } = useLanguage();

  return (
    <footer id="contact" className="bg-white border-t border-slate-100 pt-20 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl mb-6">
               J
            </div>
            <h4 className="font-serif font-bold text-lg text-slate-900 mb-2">{DOCTOR_NAME}</h4>
            <p className="text-slate-500 text-sm mb-6">
              {content.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-primary-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-primary-500 hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h5 className="font-bold text-slate-900 mb-6">{content.footer.quickLinks}</h5>
            <ul className="space-y-3 text-sm text-slate-600">
              {content.nav.slice(0, 4).map((link) => (
                <li key={link.label}><a href={link.href} className="hover:text-primary-600 transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-bold text-slate-900 mb-6">{content.footer.contact}</h5>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 shrink-0" />
                <span>Rua Exemplo, 123 - Sala 405<br />Centro, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500 shrink-0" />
                <span>contato@drjoaoalfredo.com.br</span>
              </li>
            </ul>
          </div>

          {/* Map (Placeholder) */}
          <div className="h-48 rounded-xl overflow-hidden bg-slate-200 relative">
             <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
               <span className="text-slate-400 font-medium flex items-center gap-2">
                 <MapPin />
                 Google Maps Embed
               </span>
             </div>
             {/* In a real app, embed the iframe here */}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {DOCTOR_NAME}. CRO-SP 00000.</p>
          <p className="mt-2 md:mt-0">{content.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};