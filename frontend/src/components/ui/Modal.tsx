'use client';

import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-xl border border-sapphire-deep bg-dark-sapphire/70 p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-glaucous-light pb-3 mb-4">
          <h3 className="text-sm font-bold tracking-tight text-glaucous-light uppercase">{title}</h3>
          <button onClick={onClose} className="rounded p-1 text-glaucous-light hover:bg-sapphire-deep hover:text-white transition-all">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
