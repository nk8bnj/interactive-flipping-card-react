import { useRef, useCallback, useEffect } from "react";
import soundFile from "../assets/sound.mp3";

export const useSound = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(soundFile);
    audioRef.current.volume = 0.5;
  }, []);

  const playSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(err => {
        console.warn("Sound play prevented:", err);
      });
    }
  }, []);

  return playSound;
};
