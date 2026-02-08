import React, { useState, useRef, useEffect } from 'react';
import { ClayCard, ClayButton } from './ClayComponents';
import { Play, Pause, SkipBack, SkipForward, Volume2, ChevronDown } from 'lucide-react';
import { SHADOWS, PODCAST_EPISODES } from '../constants';

export const PodcastPlayer: React.FC = () => {
  const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentEpisode = PODCAST_EPISODES[currentEpisodeIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play error:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const selectEpisode = (index: number) => {
    setCurrentEpisodeIndex(index);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setShowDropdown(false);
  };

  const nextEpisode = () => {
    if (currentEpisodeIndex < PODCAST_EPISODES.length - 1) {
      selectEpisode(currentEpisodeIndex + 1);
    }
  };

  const prevEpisode = () => {
    if (currentEpisodeIndex > 0) {
      selectEpisode(currentEpisodeIndex - 1);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentEpisodeIndex]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newProgress = (clickX / rect.width) * 100;
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  return (
    <ClayCard className="w-full">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Album Art / Visualizer */}
        <div 
          className={`w-32 h-32 sm:w-40 sm:h-40 rounded-full flex-shrink-0 bg-gradient-to-br from-[#0EA5E9] to-[#3B82F6] flex items-center justify-center relative ${isPlaying ? 'animate-clay-breathe' : ''}`}
          style={{ boxShadow: SHADOWS.clayButton }}
        >
          <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
          <Volume2 size={48} className="text-white" />
        </div>

        <div className="flex-1 w-full space-y-4">
          {/* Episode Selector Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-full text-left flex items-center justify-between p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-colors"
            >
              <div>
                <h3 className="text-xl font-black font-nunito text-[#332F3A]">{currentEpisode.title}</h3>
                <p className="text-[#635F69] text-sm">{currentEpisode.description}</p>
              </div>
              <ChevronDown size={24} className={`text-[#7C3AED] transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            {showDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg z-10 overflow-hidden" style={{ boxShadow: SHADOWS.clayCard }}>
                {PODCAST_EPISODES.map((episode, index) => (
                  <button
                    key={episode.id}
                    onClick={() => selectEpisode(index)}
                    className={`w-full text-left p-4 hover:bg-[#F4F1FA] transition-colors ${index === currentEpisodeIndex ? 'bg-[#F4F1FA] border-l-4 border-[#7C3AED]' : ''}`}
                  >
                    <p className="font-bold text-[#332F3A]">{episode.title}</p>
                    <p className="text-sm text-[#635F69]">{episode.description} • {episode.duration}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <audio ref={audioRef} src={currentEpisode.url} preload="metadata" />

          {/* Progress Bar - Now clickable */}
          <div className="w-full">
            <div 
              className="h-4 bg-[#EFEBF5] rounded-full overflow-hidden cursor-pointer" 
              style={{ boxShadow: SHADOWS.clayPressed }}
              onClick={handleSeek}
            >
              <div 
                className="h-full bg-gradient-to-r from-[#DB2777] to-[#7C3AED] transition-all duration-100 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-[#635F69] mt-2 font-bold">
              <span>{formatTime(currentTime)}</span>
              <span>{duration ? formatTime(duration) : currentEpisode.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <ClayButton variant="icon" onClick={prevEpisode} aria-label="Forrige episode">
              <SkipBack size={20} />
            </ClayButton>
            
            <ClayButton 
              onClick={togglePlay} 
              className="!rounded-full !w-20 !h-20 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)' }}
              aria-label={isPlaying ? 'Pause' : 'Spill av'}
            >
              {isPlaying ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
            </ClayButton>

            <ClayButton variant="icon" onClick={nextEpisode} aria-label="Neste episode">
              <SkipForward size={20} />
            </ClayButton>
          </div>
        </div>
      </div>
    </ClayCard>
  );
};