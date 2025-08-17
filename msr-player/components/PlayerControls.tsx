
import React from 'react';
import type { Song, Podcast } from '../types';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import NextIcon from './icons/NextIcon';
import PrevIcon from './icons/PrevIcon';
import VolumeUpIcon from './icons/VolumeUpIcon';
import VolumeDownIcon from './icons/VolumeDownIcon';

interface PlayerControlsProps {
  currentItem: Song | Podcast | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
}

const formatTime = (timeInSeconds: number): string => {
  if (isNaN(timeInSeconds)) return '0:00';
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const PlayerControls: React.FC<PlayerControlsProps> = ({
  currentItem,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
}) => {
  const noItem = !currentItem;

  const imageUrl = currentItem ? ('albumArtUrl' in currentItem ? currentItem.albumArtUrl : currentItem.coverArtUrl) : '';
  const title = currentItem ? currentItem.title : "Nothing Playing";
  const artistOrShow = currentItem ? ('artist' in currentItem ? currentItem.artist : currentItem.showName) : '';
  const songwriterText = currentItem && 'songwriter' in currentItem && currentItem.songwriter ? ` • ${currentItem.songwriter}` : '';


  return (
    <div className="bg-gray-800/80 backdrop-blur-lg text-white p-4 shadow-2xl-top flex flex-col md:flex-row md:items-center">
      {/* Song Info */}
      <div className="w-full md:w-1/4 flex items-center min-w-0">
        {currentItem ? (
            <>
              <img src={imageUrl} alt={title} className="w-14 h-14 rounded-lg mr-4 shadow-md flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-bold truncate">{title}</p>
                <p className="text-sm text-gray-400 truncate">{artistOrShow}{songwriterText}</p>
              </div>
            </>
          ) : (
            <div className="w-full h-14 flex items-center">
                <div className="w-14 h-14 rounded-lg mr-4 bg-gray-700"/>
                <div>
                    <p className="font-bold text-gray-400">Nothing Playing</p>
                </div>
            </div>
        )}
      </div>
      
      {/* Main Controls & Progress Bar */}
      <div className="w-full md:w-1/2 flex flex-col items-center mt-3 md:mt-0">
        <div className="flex items-center space-x-6">
          <button onClick={onPrev} disabled={noItem} className="disabled:opacity-50 disabled:cursor-not-allowed hover:text-primary-400 transition-colors">
            <PrevIcon className="w-6 h-6" />
          </button>
          <button onClick={onPlayPause} disabled={noItem} className="p-3 rounded-full bg-primary-500 text-gray-900 hover:bg-primary-400 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed scale-110">
            {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
          </button>
          <button onClick={onNext} disabled={noItem} className="disabled:opacity-50 disabled:cursor-not-allowed hover:text-primary-400 transition-colors">
            <NextIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="w-full max-w-xl flex items-center space-x-2 mt-2">
          <span className="text-xs text-gray-400 w-10 text-center">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            disabled={noItem}
            className="w-full h-1.5 bg-gray-600 rounded-full appearance-none cursor-pointer disabled:cursor-not-allowed"
          />
          <span className="text-xs text-gray-400 w-10 text-center">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume Control (Desktop Only) */}
      <div className="w-full md:w-1/4 hidden md:flex items-center justify-end space-x-2">
          <VolumeDownIcon className="w-5 h-5 text-gray-400"/>
          <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="w-24 h-1.5 bg-gray-600 rounded-full appearance-none cursor-pointer"
          />
          <VolumeUpIcon className="w-5 h-5 text-gray-400"/>
      </div>
    </div>
  );
};

export default PlayerControls;