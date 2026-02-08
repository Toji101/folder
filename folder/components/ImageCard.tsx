
import React from 'react';
import { GalleryItem, ViewType } from '../types';

interface ImageCardProps {
  item: GalleryItem;
  viewMode: ViewType;
  onDelete: (id: string) => void;
  onRestore: (id: string) => void;
  onPermanentDelete: (id: string) => void;
  onView: (item: GalleryItem) => void;
  onToggleFavorite: (id: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ 
  item, 
  viewMode, 
  onDelete, 
  onRestore, 
  onPermanentDelete, 
  onView,
  onToggleFavorite
}) => {
  const isVideo = item.type === 'video';
  const isFavorite = item.isFavorite;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
      {/* Media Container */}
      <div 
        className="relative aspect-square overflow-hidden cursor-pointer bg-slate-100"
      >
        {/* Favorite Button Overlay */}
        {viewMode !== 'trash' && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            className={`absolute top-3 left-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500 text-white opacity-100 scale-110' 
                : 'bg-white/40 text-white opacity-0 group-hover:opacity-100 hover:bg-white/60'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        )}

        <div onClick={() => onView(item)} className="w-full h-full">
          {isVideo ? (
            <div className="w-full h-full flex items-center justify-center relative">
              <video 
                src={item.url} 
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                muted
                playsInline
                preload="metadata"
                onMouseEnter={(e) => {
                  const video = e.currentTarget;
                  video.play().catch(err => console.debug("Autoplay prevented", err));
                }}
                onMouseLeave={(e) => {
                  const video = e.currentTarget;
                  video.pause();
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black/30 backdrop-blur-sm p-3 rounded-full text-white transform group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            <img 
              src={item.url} 
              alt={item.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
        </div>
        
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
        
        {/* Type Badge */}
        <div className="absolute bottom-3 right-3 pointer-events-none">
          <div className="bg-white/90 backdrop-blur px-2 py-1 rounded-lg shadow-sm text-[10px] font-bold text-slate-600 uppercase">
            {item.type}
          </div>
        </div>
      </div>

      {/* Info & Controls */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-slate-800 truncate mb-1" title={item.name}>
          {item.name}
        </h3>
        <p className="text-[10px] text-slate-400 mb-4">
          {(item.size / 1024).toFixed(1)} KB • {new Date(item.timestamp).toLocaleDateString()}
        </p>

        <div className="mt-auto flex gap-2">
          {viewMode !== 'trash' ? (
            <>
              <button 
                onClick={() => onView(item)}
                className="flex-1 py-1.5 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-lg transition-colors border border-slate-200"
              >
                View
              </button>
              <button 
                onClick={() => onDelete(item.id)}
                className="flex-1 py-1.5 px-3 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition-colors border border-red-100"
              >
                Delete
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => onRestore(item.id)}
                className="flex-1 py-1.5 px-3 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-medium rounded-lg transition-colors border border-blue-100"
              >
                Restore
              </button>
              <button 
                onClick={() => onPermanentDelete(item.id)}
                className="flex-1 py-1.5 px-3 bg-slate-800 hover:bg-black text-white text-xs font-medium rounded-lg transition-colors"
              >
                Purge
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
