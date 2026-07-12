'use client';

import { useRef } from 'react';
import { Upload } from 'lucide-react';
import { annotationService } from '@/services/annotation.service';

interface UploadPanelProps {
  onUploaded: () => void;
}

export default function UploadPanel({ onUploaded }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      const uploads = Array.from(files).map(f => annotationService.uploadImage(f));
      await Promise.all(uploads);
      onUploaded();
    } catch {
      alert('Upload failed');
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFiles}
      />
      <div
        onClick={() => inputRef.current?.click()}
        className="border border-dashed border-dark-sapphire rounded-xl p-4 w-full max-w-md bg-glaucous-blue/30 backdrop-blur-sm flex flex-col items-center justify-center text-center cursor-pointer transition-all mb-4"
      >
        <Upload className="h-5 w-5 text-dark-sapphire/70 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-dark-sapphire/70">
          Upload Images
        </span>
      </div>
    </>
  );
}
