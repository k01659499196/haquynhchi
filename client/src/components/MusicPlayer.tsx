/*
 * MusicPlayer - Retro Arcade style music player
 * Design: Dark panel with neon glow, pixel font labels
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

interface Song {
  id: string;
  title: string;
  artist: string;
  path: string;
}

interface MusicPlayerProps {
  songs: Song[];
}

export default function MusicPlayer({ songs }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = songs[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (currentTrackIndex < songs.length - 1) {
        setCurrentTrackIndex(currentTrackIndex + 1);
      } else {
        setCurrentTrackIndex(0);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, songs.length]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.path;
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentTrackIndex, currentTrack.path, isPlaying]);

  const togglePlayPause = () => setIsPlaying(!isPlaying);

  const handlePrevious = () => {
    setCurrentTrackIndex(currentTrackIndex > 0 ? currentTrackIndex - 1 : songs.length - 1);
  };

  const handleNext = () => {
    setCurrentTrackIndex(currentTrackIndex < songs.length - 1 ? currentTrackIndex + 1 : 0);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4">
      <audio ref={audioRef} crossOrigin="anonymous" />

      {/* Display */}
      <div
        className="p-3 mb-4 rounded"
        style={{
          background: '#050a1a',
          border: '2px solid #00FFFF',
          boxShadow: 'inset 0 0 10px rgba(0, 255, 255, 0.15)',
        }}
      >
        <div className="pixel-font text-cyan-400 text-xs mb-1" style={{ textShadow: '0 0 5px #00FFFF' }}>
          ♫ NOW PLAYING ♫
        </div>
        <div className="text-white text-sm font-semibold truncate">{currentTrack.title}</div>
        <div className="text-gray-400 text-xs truncate">{currentTrack.artist}</div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleProgressChange}
          className="w-full h-2 rounded cursor-pointer"
          style={{
            accentColor: '#FF1493',
            background: '#1a1f3a',
          }}
        />
        <div className="flex justify-between text-xs mt-1" style={{ color: '#00FFFF' }}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-3 mb-4">
        {[
          { icon: <SkipBack size={14} />, action: handlePrevious, label: 'Previous' },
          { icon: isPlaying ? <Pause size={14} /> : <Play size={14} />, action: togglePlayPause, label: isPlaying ? 'Pause' : 'Play' },
          { icon: <SkipForward size={14} />, action: handleNext, label: 'Next' },
        ].map((btn) => (
          <button
            key={btn.label}
            onClick={btn.action}
            title={btn.label}
            className="px-4 py-2 text-white font-bold transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #FF1493, #9D00FF)',
              border: '2px solid #FFD700',
              boxShadow: '0 0 8px rgba(255, 20, 147, 0.4)',
            }}
          >
            {btn.icon}
          </button>
        ))}
      </div>

      {/* Playlist */}
      <div>
        <div className="pixel-font text-xs text-cyan-400 mb-2" style={{ fontSize: '0.6rem', textShadow: '0 0 5px #00FFFF' }}>
          PLAYLIST
        </div>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {songs.map((song, index) => (
            <button
              key={song.id}
              onClick={() => {
                setCurrentTrackIndex(index);
                setIsPlaying(true);
              }}
              className={`w-full text-left px-3 py-2 text-xs rounded transition-all duration-200 ${
                index === currentTrackIndex
                  ? 'text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
              style={{
                background: index === currentTrackIndex
                  ? 'linear-gradient(135deg, #FF1493, #9D00FF)'
                  : 'rgba(255,255,255,0.05)',
                boxShadow: index === currentTrackIndex
                  ? '0 0 10px rgba(255, 20, 147, 0.4)'
                  : 'none',
              }}
            >
              <div className="truncate font-semibold">{song.title}</div>
              <div className="truncate opacity-70 text-xs">{song.artist}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
        <Volume2 size={12} />
        Track {currentTrackIndex + 1} / {songs.length}
      </div>
    </div>
  );
}
