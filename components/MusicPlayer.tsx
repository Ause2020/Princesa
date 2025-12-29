import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Disc } from 'lucide-react';
import { motion } from 'framer-motion';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  // Update audio source when track changes
  useEffect(() => {
    if (audioRef.current && currentTrack.src) {
      audioRef.current.src = currentTrack.src;
      audioRef.current.load();
      setProgress(0);
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentTrackIndex, currentTrack.src, isPlaying]);

  // Update progress based on actual audio playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        const newProgress = (audio.currentTime / audio.duration) * 100;
        setProgress(newProgress);
      }
    };

    const handleTimeUpdate = () => {
      updateProgress();
    };

    const handleLoadedMetadata = () => {
      if (audio.duration) {
        setProgress(0);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      // Auto-play next track
      if (currentTrackIndex < tracks.length - 1) {
        setCurrentTrackIndex(currentTrackIndex + 1);
        setIsPlaying(true);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, tracks.length, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((error) => {
          console.error('Error playing audio:', error);
          setIsPlaying(false);
        });
      }
    }
  };

  const nextTrack = () => {
    setProgress(0);
    const nextIndex = (currentTrackIndex + 1) % tracks.length;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setProgress(0);
    const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrackIndex(prevIndex);
    setIsPlaying(true);
  };

  const selectTrack = (index: number) => {
    setProgress(0);
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;

    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * audio.duration;

    audio.currentTime = newTime;
    setProgress(percentage * 100);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-softYellow border-2 border-warmYellow/50 p-8 md:p-12 rounded-sm shadow-2xl shadow-ink/20">
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="metadata" />
      
      <div className="flex flex-col md:flex-row gap-10 items-center">
        
        {/* Album Art in Player */}
        <div className="relative w-32 h-32 md:w-48 md:h-48 flex-shrink-0 rounded-sm overflow-hidden shadow-lg">
            <img 
                src="/cubierta/20251218_1435_Luz Hogareña Serenidad_simple_compose_01kcs8f2gzfwp854kaet5vh217.png"
                alt="Album Cover"
                className="w-full h-full object-cover"
            />
        </div>

        {/* Controls */}
        <div className="flex-1 w-full flex flex-col justify-center">
          <div className="text-center md:text-left mb-6">
            <h3 className="font-serif text-2xl md:text-3xl text-ink italic mb-1">
              {currentTrack.title}
            </h3>
            <p className="font-sans text-sm tracking-widest uppercase text-warmYellow/90">
              Princesa de Piel Tostada
            </p>
          </div>

          {/* Progress Bar */}
          <div 
            className="w-full h-2 bg-butter/60 rounded-full mb-6 overflow-hidden relative cursor-pointer group"
            onClick={handleProgressClick}
          >
            <div 
              className="h-full bg-warmYellow transition-all duration-100 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-warmYellow rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </div>

          <div className="flex items-center justify-center md:justify-start gap-8">
            <button 
                onClick={prevTrack} 
                className="text-ink/60 hover:text-warmYellow transition-colors"
                aria-label="Previous track"
            >
              <SkipBack size={24} strokeWidth={1.5} />
            </button>
            
            <button 
              onClick={togglePlay} 
              className="w-14 h-14 flex items-center justify-center border border-ink/20 rounded-full text-ink hover:border-warmYellow hover:text-warmYellow transition-all duration-300"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={24} fill="currentColor" strokeWidth={0} /> : <Play size={24} fill="currentColor" strokeWidth={0} className="ml-1" />}
            </button>

            <button 
                onClick={nextTrack} 
                className="text-ink/60 hover:text-warmYellow transition-colors"
                aria-label="Next track"
            >
              <SkipForward size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Playlist */}
      <div className="mt-12 border-t border-butter/60 pt-8">
        <ul className="space-y-3">
          {tracks.map((track, index) => (
            <li 
              key={track.id}
              onClick={() => selectTrack(index)}
              className={`flex justify-between items-center cursor-pointer group p-2 rounded-sm transition-colors ${
                currentTrackIndex === index ? 'bg-warmYellow/30' : 'hover:bg-warmYellow/20'
              }`}
            >
              <div className="flex items-center gap-4">
                 <span className={`font-serif text-sm w-4 ${currentTrackIndex === index ? 'text-warmYellow' : 'text-ink/40'}`}>
                    {index + 1}
                 </span>
                 <span className={`font-sans text-base ${currentTrackIndex === index ? 'text-ink font-medium' : 'text-ink/70'}`}>
                    {track.title}
                 </span>
              </div>
              <span className="font-sans text-xs text-ink/40">{track.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MusicPlayer;