import { useEffect, useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Card } from './ui/card';
import { useAudioPlayer } from '../hooks/useAudioPlayer';

interface AudioPlayerProps {
  audioUrl: string | null;
  title?: string;
  autoPlay?: boolean;
}

export function AudioPlayer({ audioUrl, title, autoPlay = false }: AudioPlayerProps) {
  const {
    isPlaying, isLoaded, isError, isLoading, currentTime, duration,
    volume, playbackRate, play, pause, seek, setVolume, setPlaybackRate,
    loadAudio, errorMessage
  } = useAudioPlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);
  const hasAutoPlayed = useRef(false);

  useEffect(() => {
    hasAutoPlayed.current = false;
    loadAudio(audioUrl);
  }, [audioUrl, loadAudio]);

  // Auto-play when audio is loaded
  useEffect(() => {
    if (isLoaded && autoPlay && !hasAutoPlayed.current && audioUrl) {
      hasAutoPlayed.current = true;
      play();
    }
  }, [isLoaded, autoPlay, audioUrl, play]);

  const handleToggleMute = () => {
    if (isMuted) {
      setVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };
  
  const handleSpeedChange = () => {
    const rates = [0.75, 1.0, 1.25, 1.5, 2.0];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4 rounded-[18px] bg-emerald-deep text-white">
        <Loader2 className="size-5 animate-spin text-gold mr-2" />
        <p className="text-xs font-medium text-[#D1E4DC]">Memuat audio...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-between p-3 rounded-[16px] bg-amber-soft dark:bg-amber-900/25 border border-gold/30">
        <p className="text-gold-deep dark:text-gold text-xs font-medium">{errorMessage}</p>
        <Button variant="outline" size="sm" onClick={() => loadAudio(audioUrl)}>
          <RotateCcw className="size-4" />
        </Button>
      </div>
    );
  }
  
  if (!audioUrl) return null;

  return (
    <Card className="p-4 bg-emerald-deep text-white border border-white/10 rounded-[20px] shadow-ns-float">
      {title && (
        <p className="text-gold font-display font-bold text-xs truncate mb-2.5">
          {title}
        </p>
      )}
      <div className="space-y-3">
        <Slider
          value={[currentTime]} max={duration || 1} step={1}
          onValueChange={(v: number[]) => seek(v[0])} disabled={!isLoaded}
        />
        <div className="flex justify-between text-[11px] text-[#D1E4DC]">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            <Button variant="ghost" size="sm" onClick={handleToggleMute} disabled={!isLoaded} className="text-white hover:bg-white/10 px-2">
              {isMuted || volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]} max={1} step={0.1}
              onValueChange={(v: number[]) => { setVolume(v[0]); setIsMuted(v[0] === 0); }}
              disabled={!isLoaded} className="w-14 sm:w-20"
            />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Button variant="ghost" size="sm" onClick={handleSpeedChange} disabled={!isLoaded} className="px-2.5 text-xs text-white hover:bg-white/10">
              {playbackRate}x
            </Button>
            <Button onClick={isPlaying ? pause : play} disabled={!isLoaded} className="bg-gold hover:bg-gold-bright text-emerald-deep size-10 rounded-full shadow-md">
              {isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
