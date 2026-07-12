'use client';

import { useState, useEffect, useCallback } from 'react';
import ProtectedRouteGate from '@/components/auth/ProtectedRouteGate';
import ImageStrip from '@/components/annotate/ImageStrip';
import UploadPanel from '@/components/annotate/UploadPanel';
import AnnotationCanvas from '@/components/annotate/AnnotationCanvas';
import { AnnotatedImage } from '@/types/annotation';
import { annotationService } from '@/services/annotation.service';

const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

function resolveImageUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${BASE_API_URL}${path}`;
}

export default function AnnotatePage() {
  const [images, setImages] = useState<AnnotatedImage[]>([]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchImages = useCallback(async () => {
    try {
      const data = await annotationService.fetchImages();
      const resolved = data.map(img => ({ ...img, image: resolveImageUrl(img.image) }));
      setImages(resolved);
      if (idx >= resolved.length) setIdx(0);
    } catch {
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const handleDeleteImage = async (imageId: number) => {
    try {
      await annotationService.deleteImage(imageId);
      const newImages = images.filter(i => i.id !== imageId);
      setImages(newImages);
      if (idx >= newImages.length) setIdx(Math.max(0, newImages.length - 1));
    } catch {
      alert('Failed to delete image');
    }
  };

  const currentImage = images[idx] || null;

  return (
    <ProtectedRouteGate>
    <div className="p-4 sm:p-8 sm:px-12 w-full">
      <div className="mb-6">
        <h2 className="text-lg font-black uppercase text-dark-sapphire tracking-tight">
          Image Annotation
        </h2>
        <p className="text-xs text-sapphire-deep/80">
          Upload images and draw bounding polygons to map spatial coordinate data
        </p>
      </div>

      <UploadPanel onUploaded={fetchImages} />

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-75 rounded-xl bg-glaucous-blue/20 border border-dark-sapphire">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-solar-flare animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-solar-flare animate-pulse [animation-delay:150ms]" />
            <div className="h-2 w-2 rounded-full bg-solar-flare animate-pulse [animation-delay:300ms]" />
          </div>
          <span className="mt-3 text-[10px] font-bold uppercase text-solar-flare/50">
            Loading images...
          </span>
        </div>

      ) : images.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-75 rounded-xl bg-glaucous-blue/20 border border-dark-sapphire gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sapphire-deep border border-dark-sapphire">
            <svg className="h-6 w-6 text-solar-flare" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-bold text-dark-sapphire/70">No images yet</h3>
            <p className="mt-1 text-[10px] font-medium text-sapphire-deep/70 max-w-60">
              Upload a PNG or JPEG file to start plotting vector polygons on your image
            </p>
          </div>
        </div>
      ) : (
        <>
          <ImageStrip images={images} activeIndex={idx} onSelect={setIdx} onDeleteImage={handleDeleteImage} />
          {currentImage && (
            <AnnotationCanvas image={currentImage} onPolygonChange={fetchImages} sliceIndex={idx} totalSlices={images.length} onSliceChange={setIdx} />
          )}
        </>
      )}
    </div>
    </ProtectedRouteGate>
  );
}
