
import React from 'react';
import type { Podcast } from '../types';
import PlusIcon from './icons/PlusIcon';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import VolumeUpIcon from './icons/VolumeUpIcon';

interface PodcastLibraryProps {
  podcasts: Podcast[];
  onPlay: (podcast: Podcast) => void;
  onSelectPodcastToAdd: (podcast: Podcast) => void;
  currentPodcastId?: number;
  isPlaying: boolean;
}

const PodcastLibrary: React.FC<PodcastLibraryProps> = ({ podcasts, onPlay, onSelectPodcastToAdd, currentPodcastId, isPlaying }) => {
  return (
    <div className="bg-gray-800/50 rounded-lg shadow-xl h-full flex flex-col">
      <h2 className="text-xl font-semibold p-4 border-b border-gray-700 text-primary-300">Podcast Library</h2>
      <div className="overflow-y-auto flex-grow">
        <ul>
          {podcasts.map(podcast => {
            const isCurrentlyPlaying = currentPodcastId === podcast.id && isPlaying;
            const isCurrentPodcast = currentPodcastId === podcast.id;

            return (
              <li
                key={podcast.id}
                className={`flex items-center p-3 border-b border-gray-700/50 hover:bg-gray-700/50 transition-colors duration-200 ${isCurrentPodcast ? 'bg-primary-500/10' : ''}`}
              >
                <img src={podcast.coverArtUrl} alt={podcast.title} className="w-10 h-10 rounded-md mr-4 object-cover flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <p className={`font-semibold truncate ${isCurrentPodcast ? 'text-primary-400' : 'text-gray-100'}`}>{podcast.title}</p>
                  <p className="text-sm text-gray-400 truncate">{podcast.showName}</p>
                </div>
                {isCurrentPodcast && <VolumeUpIcon className="w-5 h-5 text-primary-400 mr-4 animate-pulse" />}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onPlay(podcast)}
                    className="p-2 rounded-full bg-gray-700 hover:bg-primary-500 text-gray-200 hover:text-white transition-all duration-200"
                    aria-label={isCurrentlyPlaying ? 'Pause' : 'Play'}
                  >
                    {isCurrentlyPlaying ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => onSelectPodcastToAdd(podcast)}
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

export default PodcastLibrary;