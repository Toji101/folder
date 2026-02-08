
import React from 'react';
import { ViewType } from '../types';

interface NavbarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  activeCount: number;
  trashCount: number;
  favCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange, activeCount, trashCount, favCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass shadow-sm px-4">
      <div className="container mx-auto h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">G</div>
          <span className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">Galerie</span>
        </div>

        <div className="flex gap-1 sm:gap-2">
          <button 
            onClick={() => onViewChange('gallery')}
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
              currentView === 'gallery' 
              ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100' 
              : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Gallery
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              currentView === 'gallery' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {activeCount}
            </span>
          </button>

          <button 
            onClick={() => onViewChange('favorites')}
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
              currentView === 'favorites' 
              ? 'bg-red-50 text-red-600 shadow-sm border border-red-100' 
              : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Favoris
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              currentView === 'favorites' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {favCount}
            </span>
          </button>
          
          <button 
            onClick={() => onViewChange('trash')}
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
              currentView === 'trash' 
              ? 'bg-slate-100 text-slate-800 shadow-sm border border-slate-200' 
              : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Corbeille
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              currentView === 'trash' ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {trashCount}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
