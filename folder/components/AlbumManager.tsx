
import React, { useState } from 'react';
import { Album } from '../types';


interface AlbumManagerProps {
  albums: Album[];
  selectedId: string;
  onSelect: (id: string) => void;
  onCreate: (name: string, pin?: string) => void;
  onDelete: (id: string) => void;
}

const AlbumManager: React.FC<AlbumManagerProps> = ({ 
  albums, 
  selectedId, 
  onSelect, 
  onCreate, 
  onDelete
}) => {
  const [newAlbumName, setNewAlbumName] = useState('');
  const [pin, setPin] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [wantsLock, setWantsLock] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAlbumName.trim()) {
      onCreate(newAlbumName.trim(), wantsLock ? pin : undefined);
      setNewAlbumName('');
      setPin('');
      setWantsLock(false);
      setIsAdding(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-4 shadow-sm border border-slate-200/50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-800 uppercase text-xs tracking-wider">Albums</h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`p-1.5 rounded-full transition-all ${isAdding ? 'bg-slate-200 text-slate-600 rotate-45' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="mb-6 space-y-3 animate-in slide-in-from-top-2 duration-200 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
          <div>
            <input 
              autoFocus
              type="text" 
              placeholder="Album name..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
              required
            />
          </div>
          
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                checked={wantsLock}
                onChange={(e) => setWantsLock(e.target.checked)}
              />
              <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors">Lock with PIN</span>
            </label>
          </div>

          {wantsLock && (
            <input 
              type="password" 
              placeholder="4-digit PIN"
              maxLength={4}
              pattern="\d*"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              required={wantsLock}
            />
          )}

          <button 
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
          >
            Create Album
          </button>
        </form>
      )}

      <div className="space-y-1">
        <button 
          onClick={() => onSelect('all')}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            selectedId === 'all' ? 'bg-blue-600 text-white shadow-md shadow-blue-100' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          All Media
        </button>
        
        {albums.map((album) => {
          // Album is only considered 'unlocked' visually if it's the currently selected one
          const isCurrentlyUnlocked = album.isLocked && selectedId === album.id;
          const isLockedIcon = album.isLocked && !isCurrentlyUnlocked;
          
          return (
            <div key={album.id} className="group flex items-center gap-1">
              <button 
                onClick={() => onSelect(album.id)}
                className={`flex-grow text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${
                  selectedId === album.id ? 'bg-blue-600 text-white shadow-md shadow-blue-100' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span className="truncate">{album.name}</span>
                </div>
                {album.isLocked && (
                  <div className={`${isLockedIcon ? 'text-slate-400 group-hover:text-slate-500' : 'text-green-400'}`}>
                    {isLockedIcon ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 016 0v2h2V7a5 5 0 00-5-5z" />
                      </svg>
                    )}
                  </div>
                )}
              </button>
              {album.id !== 'nature-preloaded' && (
                <button 
                  onClick={() => onDelete(album.id)}
                  className={`opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 transition-all rounded-lg hover:bg-red-50 ${selectedId === album.id ? 'text-blue-100 hover:text-white' : ''}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlbumManager;
