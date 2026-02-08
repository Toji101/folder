
import React from 'react';
import { GalleryItem } from '../types';

interface ImageOverlayProps {
  item: GalleryItem;
  onClose: () => void;
}

const ImageOverlay: React.FC<ImageOverlayProps> = ({ item, onClose }) => {
  const isVideo = item.type === 'video';

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.94)' }}
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-10 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full backdrop-blur-md"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="relative max-w-5xl w-full max-h-full flex flex-col items-center">
        {isVideo ? (
          <video 
            src={item.url} 
            controls 
            autoPlay 
            playsInline
            className="max-w-full max-h-[75vh] shadow-2xl rounded-lg bg-black"
          />
        ) : (
          <img 
            src={item.url} 
            alt={item.name} 
            className="max-w-full max-h-[75vh] object-contain shadow-2xl rounded-lg"
          />
        )}
        
        <div className="mt-8 text-center text-white bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 w-full max-w-lg">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-blue-500 text-[10px] font-bold uppercase tracking-wider">
              {item.type}
            </span>
            <h2 className="text-xl font-semibold">{item.name}</h2>
          </div>
          <p className="text-sm text-white/50">
            Added {new Date(item.timestamp).toLocaleString()} • {(item.size / (1024 * 1024)).toFixed(2)} MB
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageOverlay;
