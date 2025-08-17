
import React from 'react';
import type { Song } from '../types';
import PlusIcon from './icons/PlusIcon';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import VolumeUpIcon from './icons/VolumeUpIcon';

interface MusicLibraryProps {
  songs: Song[];
  onPlay: (song: Song) => void;
  onSelectSongToAdd: (song: Song) => void;
  currentSongId?: number;
  isPlaying: boolean;
}

const MusicLibrary: React.FC<MusicLibraryProps> = ({ songs, onPlay, onSelectSongToAdd, currentSongId, isPlaying }) => {
  return (
    <div className="bg-gray-800/50 rounded-lg shadow-xl h-full flex flex-col">
      <h2 className="text-xl font-semibold p-4 border-b border-gray-700 text-primary-300">Music Library</h2>
      <div className="overflow-y-auto flex-grow">
        <ul>
          {songs.map(song => {
            const isCurrentlyPlaying = currentSongId === song.id && isPlaying;
            const isCurrentSong = currentSongId === song.id;

            return (
              <li
                key={song.id}
                className={`flex items-center p-3 border-b border-gray-700/50 hover:bg-gray-700/50 transition-colors duration-200 ${isCurrentSong ? 'bg-primary-500/10' : ''}`}
              >
                <img src={song.albumArtUrl} alt={song.title} className="w-10 h-10 rounded-md mr-4 object-cover flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <p className={`font-semibold truncate ${isCurrentSong ? 'text-primary-400' : 'text-gray-100'}`}>{song.title}</p>
                  <p className="text-sm text-gray-400 truncate">{song.artist}{song.songwriter && ` • ${song.songwriter}`}</p>
                </div>
                {isCurrentSong && <VolumeUpIcon className="w-5 h-5 text-primary-400 mr-4 animate-pulse" />}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onPlay(song)}
                    className="p-2 rounded-full bg-gray-700 hover:bg-primary-500 text-gray-200 hover:text-white transition-all duration-200"
                    aria-label={isCurrentlyPlaying ? 'Pause' : 'Play'}
                  >
                    {isCurrentlyPlaying ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => onSelectSongToAdd(song)}
                    className="p-2 rounded-full bg-gray-700 hover:bg-blue-500 text-gray-200 hover:text-white transition-all duration-200"
                    aria-label="Add to playlist"
                  >
                    <PlusIcon className="w-5 h-5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default MusicLibrary;
