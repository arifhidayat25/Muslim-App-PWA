import { useState, useRef, useCallback, useEffect } from 'react';

interface UseAudioPlayerReturn {
  isPlaying: boolean;
  isLoaded: boolean;
  isError: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  play: () => Promise<void>;
  pause: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  setPlaybackRate: (rate: number) => void;
  loadAudio: (audioUrl: string | null) => void;
  audioRef: React.RefObject<HTMLAudioElement>;
  errorMessage: string;
  currentAudioUrl: string | null;
}

export const useAudioPlayer = (): UseAudioPlayerReturn => {
  // Initialize ref lazily and only once.
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (audioRef.current === null) {
    audioRef.current = new Audio();
  }

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [playbackRate, setPlaybackRateState] = useState(1.0);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string | null>(null);

  // Setup event listeners in a single effect
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => {
      setIsLoading(false);
      setIsLoaded(true);
    };
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoading(false);
      setIsLoaded(true);
    };
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const handleError = () => {
      let message = 'Gagal memuat audio. Sumber mungkin tidak tersedia.';
      setErrorMessage(message);
      setIsError(true);
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    // Cleanup function
    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const loadAudio = useCallback((audioUrl: string | null) => {
    const audio = audioRef.current;
    if (!audio || audio.src === audioUrl) return;

    audio.pause();
    setIsPlaying(false);
    setIsLoaded(false);
    setIsLoading(true);
    setIsError(false);
    setErrorMessage('');
    setCurrentTime(0);
    setDuration(0);
    
    if (!audioUrl) {
      audio.removeAttribute('src');
      setCurrentAudioUrl(null);
      setIsLoading(false);
      return;
    }
    
    setCurrentAudioUrl(audioUrl);
    audio.src = audioUrl;
    audio.load();
  }, []);

  const play = useCallback(async (): Promise<void> => {
    const audio = audioRef.current;
    if (!audio || !currentAudioUrl) return;
    try {
      await audio.play();
      setIsPlaying(true);
      setIsError(false);
    } catch (error) {
      setErrorMessage('Gagal memutar audio. Coba lagi.');
      setIsError(true);
      setIsPlaying(false);
    }
  }, [currentAudioUrl]);

  const pause = useCallback((): void => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const seek = useCallback((time: number): void => {
    const audio = audioRef.current;
    if (!audio || !isLoaded) return;
    const validTime = Math.max(0, Math.min(duration, time));
    audio.currentTime = validTime;
    setCurrentTime(validTime);
  }, [duration, isLoaded]);

  const setVolume = useCallback((newVolume: number): void => {
    const vol = Math.max(0, Math.min(1, newVolume));
    setVolumeState(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  const setPlaybackRate = useCallback((rate: number): void => {
    const newRate = Math.max(0.5, Math.min(2.0, rate));
    setPlaybackRateState(newRate);
    if (audioRef.current) audioRef.current.playbackRate = newRate;
  }, []);

  return { isPlaying, isLoaded, isError, isLoading, currentTime, duration, volume, playbackRate, play, pause, seek, setVolume, setPlaybackRate, loadAudio, audioRef: audioRef as React.RefObject<HTMLAudioElement>, errorMessage, currentAudioUrl };
};