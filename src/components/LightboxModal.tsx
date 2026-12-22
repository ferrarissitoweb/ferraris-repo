import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  imageSrc: string;
  imageTitle: string;
  imageDescription: string;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  imageSrc,
  imageTitle,
  imageDescription,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white text-slate-900 hover:bg-red-600 hover:text-white transition-colors z-50 border border-slate-200 shadow-lg"
        aria-label="Chiudi finestra"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation Buttons */}
      <button
        onClick={onPrev}
        className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white text-slate-900 hover:bg-red-600 hover:text-white transition-colors border border-slate-200 shadow-lg z-40"
        aria-label="Immagine precedente"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white text-slate-900 hover:bg-red-600 hover:text-white transition-colors border border-slate-200 shadow-lg z-40"
        aria-label="Immagine successiva"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Main Image View */}
      <div className="relative w-full max-w-5xl max-h-[85vh] flex flex-col items-center justify-center px-8 sm:px-12">
        <img
          src={imageSrc}
          alt={imageTitle}
          className="max-h-[65vh] sm:max-h-[72vh] max-w-full object-contain rounded-xl border border-slate-200 bg-white shadow-2xl"
        />

        {/* Caption Bar */}
        <div className="mt-4 w-full max-w-2xl bg-white rounded-xl border border-slate-200 px-4 py-3 text-center shadow-lg">
          <h4 className="text-slate-900 font-bold text-base sm:text-xl break-words">{imageTitle}</h4>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 break-words">{imageDescription}</p>
          <p className="text-slate-500 text-xs mt-2 font-mono">
            Immagine {currentIndex + 1} di {totalCount} • Ferraris Meccanica
          </p>
        </div>
      </div>
    </div>
  );
};
