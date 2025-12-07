import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { DOCTOR_NAME } from '../constants';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, content } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'PT' ? 'EN' : 'PT');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group"
        >
           <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
             J
           </div>
           <div>
             <h1 className={`font-serif font-bold leading-tight ${isScrolled ? 'text-slate-800' : 'text-slate-800'}`}>
               Dr. João Alfredo
             </h1>
             <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium hidden md:block">
               {content.doctorTitle.split(' ')[0]} {/** Just first word for small label or full title? using simple label here */}
               Odontologia
             </p>
           </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {content.nav.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          
          <div className="h-4 w-px bg-slate-200 mx-2" />
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{language}</span>
          </button>

          <Button 
            variant="primary" 
            className="!py-2 !px-4 text-sm" 
            onClick={(e) => handleNavClick(e, '#booking')}
          >
            <Phone className="w-4 h-4 mr-2" />
            {language === 'PT' ? 'Agendar' : 'Book'}
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-slate-700 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {content.nav.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base font-medium text-slate-700 py-2 border-b border-slate-50"
            >
              {link.label}
            </a>
          ))}
          
          <div className="flex items-center justify-between py-2 border-b border-slate-50">
            <span className="text-slate-600 font-medium">Idioma / Language</span>
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-bold"
            >
              <Globe className="w-4 h-4" />
              {language}
            </button>
          </div>

          <Button fullWidth onClick={(e) => handleNavClick(e, '#booking')}>
            {content.hero.cta}
          </Button>
        </div>
      )}
    </header>
  );
};