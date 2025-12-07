import React, { useState, useEffect } from 'react';
import { X, Loader2, Plus } from 'lucide-react';
import { GalleryItem } from '../types';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Gallery: React.FC = () => {
  const { content } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [images, setImages] = useState<GalleryItem[]>(content.gallery.items);
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedMore, setHasLoadedMore] = useState(false);

  useEffect(() => {
    setImages(content.gallery.items);
    setHasLoadedMore(false);
  }, [content]);

  const handleLoadMore = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Add specific high-quality images from translations
    const currentLength = images.length;
    const newImages: GalleryItem[] = content.gallery.extraImages.map((img, index) => ({
      id: currentLength + index + 1,
      imageUrl: img.imageUrl,
      category: img.category,
      description: img.description
    }));

    setImages(prev => [...prev, ...newImages]);
    setHasLoadedMore(true);
    setIsLoading(false);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h4 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-2">{content.gallery.sectionTitle}</h4>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900">{content.gallery.headline}</h2>
            </div>
            <a href="#booking" className="text-primary-600 font-medium hover:underline decoration-2 underline-offset-4">
              {content.gallery.linkText} &rarr;
            </a>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((item, index) => (
            <RevealOnScroll key={item.id} delay={index * 50}>
              <div 
                className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-slate-100 h-full"
                onClick={() => setSelectedImage(item.id)}
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.description}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary-300 text-xs font-bold uppercase tracking-wider">{item.category}</span>
                  <p className="text-white font-medium">{item.description}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {!hasLoadedMore && (
          <RevealOnScroll delay={200}>
            <div className="mt-12 flex justify-center">
              <Button 
                variant="outline" 
                onClick={handleLoadMore}
                disabled={isLoading}
                className="min-w-[180px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {content.gallery.loading}
                  </>
                ) : (
                  <>
                    {content.gallery.loadMore}
                    <Plus className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </RevealOnScroll>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white z-50"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 relative">
             <img 
               src={images.find(i => i.id === selectedImage)?.imageUrl} 
               alt="Gallery Detail" 
               className="w-full h-auto max-h-[80vh] object-contain bg-slate-100"
             />
             <div className="p-4 bg-white border-t border-slate-100">
               <h3 className="font-bold text-lg text-slate-900">
                 {images.find(i => i.id === selectedImage)?.category}
               </h3>
               <p className="text-slate-600">
                 {images.find(i => i.id === selectedImage)?.description}
               </p>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};