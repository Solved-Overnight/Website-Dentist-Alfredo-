import React, { useState } from 'react';
import { Send, Phone, Calendar } from 'lucide-react';
import { Button } from './Button';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Booking: React.FC = () => {
  const { content } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'general',
    date: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceName = content.booking.form.options[form.service as keyof typeof content.booking.form.options];
    const message = `Olá! Gostaria de agendar uma consulta.%0A%0A*Nome:* ${form.name}%0A*Telefone:* ${form.phone}%0A*Interesse:* ${serviceName}%0A*Data preferida:* ${form.date}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="booking" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <RevealOnScroll>
          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Info Side */}
            <div className="bg-slate-900 p-10 md:w-2/5 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-[100px] opacity-20 pointer-events-none" />
              
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6">{content.booking.title}</h3>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  {content.booking.description}
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-primary-400 mt-1" />
                    <div>
                      <p className="font-semibold">{content.booking.phoneLabel}</p>
                      <p className="text-slate-400">(11) 99999-9999</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <Calendar className="w-5 h-5 text-primary-400 mt-1" />
                     <div>
                       <p className="font-semibold">{content.booking.hoursLabel}</p>
                       <p className="text-slate-400">{content.booking.hoursWeek}</p>
                       <p className="text-slate-400">{content.booking.hoursSat}</p>
                     </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                 <p className="text-sm text-slate-500">
                   {content.booking.note}
                 </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-10 md:w-3/5">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{content.booking.form.nameLabel}</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                    placeholder={content.booking.form.namePlaceholder}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{content.booking.form.phoneLabel}</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      placeholder={content.booking.form.phonePlaceholder}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{content.booking.form.dateLabel}</label>
                    <input 
                      type="date" 
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{content.booking.form.serviceLabel}</label>
                  <select 
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  >
                    <option value="general">{content.booking.form.options.general}</option>
                    <option value="ortho">{content.booking.form.options.ortho}</option>
                    <option value="invisalign">{content.booking.form.options.invisalign}</option>
                    <option value="endo">{content.booking.form.options.endo}</option>
                    <option value="estetica">{content.booking.form.options.estetica}</option>
                    <option value="other">{content.booking.form.options.other}</option>
                  </select>
                </div>

                <Button fullWidth type="submit">
                  {content.booking.form.submit}
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};