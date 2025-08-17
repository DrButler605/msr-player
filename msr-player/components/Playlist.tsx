
import React, { useState } from 'react';
import type { Song, Playlist as PlaylistType } from '../types';
import TrashIcon from './icons/TrashIcon';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import VolumeUpIcon from './icons/VolumeUpIcon';
import BackIcon from './icons/BackIcon';

interface PlaylistProps {
  playlists: PlaylistType[];
  onPlay: (song: Song, queue: Song[]) => void;
  onRemoveFromPlaylist: (playlistId: number, songId: number) => void;
  onCreatePlaylist: (name: string) => void;
  onDeletePlaylist: (playlistId: number) => void;
  currentSongId?: number;
  isPlaying: boolean;
}

const Playlist: React.FC<PlaylistProps> = ({ playlists, onPlay, onRemoveFromPlaylist, onCreatePlaylist, onDeletePlaylist, currentSongId, isPlaying }) => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<PlaylistType | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      onCreatePlaylist(newPlaylistName.trim());
      setNewPlaylistName('');
      setIsCreating(false);
    }
  };
  
  // View for displaying songs within a selected playlist
  if (selectedPlaylist) {
    return (
      <div className="bg-gray-800/50 rounded-lg shadow-xl h-full flex flex-col">
        <div className="flex items-center p-4 border-b border-gray-700">
           <button onClick={() => setSelectedPlaylist(null)} className="mr-4 p-2 rounded-full hover:bg-gray-700 transition-colors"><BackIcon className="w-5 h-5" /></button>
           <h2 className="text-xl font-semibold text-primary-300 truncate">{selectedPlaylist.name}</h2>
        </div>
        <div className="overflow-y-auto flex-grow">
          {selectedPlaylist.songs.length === 0 ? (
            <p className="text-gray-400 text-center p-8">This playlist is empty.</p>
          ) : (
            <ul>
              {selectedPlaylist.songs.map(song => {
                const isCurrentlyPlaying = currentSongId === song.id && isPlaying;
                const isCurrentSong = currentSongId === song.id;

                return (
                  <li key={song.id} className={`flex items-center p-3 border-b border-gray-700/50 hover:bg-gray-700/50 ${isCurrentSong ? 'bg-primary-500/10' : ''}`}>
                    <img src={song.albumArtUrl} alt={song.title} className="w-10 h-10 rounded-md mr-4 object-cover shrink-0" />
                    <div className="flex-grow min-w-0">
                      <p className={`font-semibold truncate ${isCurrentSong ? 'text-primary-400' : 'text-gray-100'}`}>{song.title}</p>
                      <p className="text-sm text-gray-400 truncate">{song.artist}{song.songwriter && ` • ${song.songwriter}`}</p>
                    </div>
                    {isCurrentSong && <VolumeUpIcon className="w-5 h-5 text-primary-400 mr-4 animate-pulse" />}
                    <div className="flex items-center space-x-2">
                      <button onClick={() => onPlay(song, selectedPlaylist.songs)} className="p-2 rounded-full bg-gray-700 hover:bg-primary-500 text-gray-200" aria-label={isCurrentlyPlaying ? 'Pause' : 'Play'}>
                        {isCurrentlyPlaying ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                      </button>
                      <button onClick={() => onRemoveFromPlaylist(selectedPlaylist.id, song.id)} className="p-2 rounded-full bg-gray-700 hover:bg-red-500 text-gray-200" aria-label="Remove from playlist">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    );
  }

  // Main view for displaying the list of playlists
  return (
    <div className="bg-gray-800/50 rounded-lg shadow-xl h-full flex flex-col">
      <div className="flex justify-between items-center p-4 border-b border-gray-700">
        <h2 className="text-xl font-semibold text-primary-300">My Playlists</h2>
        {!isCreating && <button onClick={() => setIsCreating(true)} className="text-sm bg-primary-500/80 hover:bg-primary-500 text-gray-900 font-bold py-1 px-3 rounded-full transition-colors">Create</button>}
      </div>
      <div className="overflow-y-auto flex-grow">
        {isCreating && (
            <form onSubmit={handleCreateSubmit} className="p-4 flex gap-2 border-b border-gray-700">
                <input type="text" value={newPlaylistName} onChange={e => setNewPlaylistName(e.target.value)} placeholder="New playlist name..." autoFocus className="w-full px-3 py-1 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500" />
                <button type="submit" className="text-sm bg-blue-500 hover:bg-blue-400 text-white font-bold py-1 px-3 rounded-lg">Save</button>
                <button type="button" onClick={() => setIsCreating(false)} className="text-sm bg-gray-600 hover:bg-gray-500 text-white font-bold py-1 px-3 rounded-lg">Cancel</button>
            </form>
        )}
        {playlists.length === 0 && !isCreating ? (
          <p className="text-gray-400 text-center p-8">No playlists created yet.</p>
        ) : (
          <ul>
            {playlists.map(p => (
              <li key={p.id} className="flex items-center p-3 border-b border-gray-700/50 hover:bg-gray-700/50 group">
                <div onClick={() => setSelectedPlaylist(p)} className="flex-grow cursor-pointer">
                  <p className="font-semibold text-gray-100">{p.name}</p>
                  <p className="text-sm text-gray-400">{p.songs.length} song{p.songs.length !== 1 && 's'}</p>
                </div>
                <button onClick={() => onDeletePlaylist(p.id)} className="p-2 rounded-full text-gray-500 hover:text-red-400 hover:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Delete playlist">
                    <TrashIcon className="w-5 h-5"/>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Playlist;
