'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnnotatedImage } from '@/types/annotation';

interface ImageStripProps {
  images: AnnotatedImage[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  onDeleteImage: (id: number) => void;
}

export default function ImageStrip({ images, activeIndex, onSelect, onDeleteImage }: ImageStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (images.length === 0) return null;

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 200;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="mb-6 w-full">
      <p className="text-[10px] font-bold uppercase text-dark-sapphire/80 mt-7.5 mb-2.5">
        Image Queue
      </p>

      <div className="relative w-full">
        {images.length > 8 && (
          <>
            <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-full px-2 bg-linear-to-r from-sapphire-deep/80 to-transparent cursor-pointer">
              <ChevronLeft className="h-5 w-5 text-solar-flare" />
            </button>

            <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-full px-2 bg-linear-to-l from-sapphire-deep/80 to-transparent cursor-pointer">
              <ChevronRight className="h-5 w-5 text-solar-flare" />
            </button>
          </>
        )}

        <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin no-scrollbar">
          {images.map((img, idx) => (
            <div key={img.id} className="relative shrink-0">
              <button
                onClick={() => onSelect(idx)}
                className={`h-12 sm:h-14 w-28 sm:w-40 flex overflow-hidden rounded-lg border bg-glaucous-blue/50 transition-all cursor-pointer
                ${idx === activeIndex ? 'border-dark-sapphire scale-[1.02] ring-2 ring-sapphire-deep/80' : 'border-dark-sapphire hover:border-glaucous-blue'}`}>
                <img src={img.image} alt={`Image ${img.id}`} className="h-full w-full object-cover" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); onDeleteImage(img.id); }}
                className="absolute top-0 -right-0.5 h-5 w-5 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-400 transition-all cursor-pointer shadow"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
