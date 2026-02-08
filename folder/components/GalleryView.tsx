
import React from 'react';
import { GalleryItem, ViewType } from '../types';
import ImageCard from './ImageCard';

interface GalleryViewProps {
  items: GalleryItem[];
  viewMode: ViewType;
  onDelete: (id: string) => void;
  onRestore: (id: string) => void;
  onPermanentDelete: (id: string) => void;
  onView: (image: GalleryItem) => void;
  onToggleFavorite: (id: string) => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({ 
  items, 
  viewMode, 
  onDelete, 
  onRestore, 
  onPermanentDelete, 
  onView,
  onToggleFavorite
}) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400">
        <div className="mb-4 bg-slate-100 p-6 rounded-full">
          {viewMode === 'gallery' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          ) : viewMode === 'favorites' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          )}
        </div>
        <p className="text-lg font-medium">
          {viewMode === 'gallery' ? "Your gallery is empty" : 
           viewMode === 'favorites' ? "No favorites yet" : 
           "The trash is empty"}
        </p>
        <p className="text-sm">
          {viewMode === 'gallery' ? "Upload some images to get started." : 
           viewMode === 'favorites' ? "Click the heart icon on any media to add it here." :
           "Items you delete will appear here."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {items.map((item) => (
        <ImageCard 
          key={item.id} 
          item={item} 
          viewMode={viewMode}
          onDelete={onDelete}
          onRestore={onRestore}
          onPermanentDelete={onPermanentDelete}
          onView={onView}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default GalleryView;
