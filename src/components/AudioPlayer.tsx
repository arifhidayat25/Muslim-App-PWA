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
      <div className="flex items-center justify-center p-4">
        <Loader2 className="size-5 animate-spin text-emerald-600 mr-2" />
        <p className="text-sm text-muted-foreground">Memuat audio...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-between p-2">
        <p className="text-amber-600 dark:text-amber-400 text-sm">{errorMessage}</p>
        <Button variant="outline" size="sm" onClick={() => loadAudio(audioUrl)}>
          <RotateCcw className="size-4" />
        </Button>
      </div>
    );
  }
  
  if (!audioUrl) return null;

  return (
    <Card className="p-4 bg-emerald-100/50 dark:bg-emerald-900/30 border-none">
      {title && (
        <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm truncate mb-2">
          {title}
        </p>
      )}
      <div className="space-y-3">
        <Slider
          value={[currentTime]} max={duration || 1} step={1}
          onValueChange={(v: number[]) => seek(v[0])} disabled={!isLoaded}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={handleToggleMute} disabled={!isLoaded}>
              {isMuted || volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]} max={1} step={0.1}
              onValueChange={(v: number[]) => { setVolume(v[0]); setIsMuted(v[0] === 0); }}
              disabled={!isLoaded} className="w-20"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleSpeedChange} disabled={!isLoaded} className="w-14 text-xs">
              {playbackRate}x
            </Button>
            <Button onClick={isPlaying ? pause : play} disabled={!isLoaded} className="bg-emerald-600 hover:bg-emerald-700 text-white size-10 rounded-full">
              {isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
