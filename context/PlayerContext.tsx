import React, { createContext, useContext, useState, ReactNode } from "react";
import usePlayer from "../hooks/usePlayer";

// Reutilizamos la interfaz ItemData para mantener consistencia
export interface TrackData {
  id: string;
  type: string;
  name: string;
  artist?: string;
  imageUrl?: string;
  previewUrl?: string; // Campo crucial para la URL de la canción
}

interface PlayerContextType {
  currentTrack: TrackData | null;
  isPlaying: boolean;
  playTrack: (track: TrackData) => void;
  pauseTrack: () => void;
  resumeTrack: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { isPlaying, play, pause } = usePlayer();
  const [currentTrack, setCurrentTrack] = useState<TrackData | null>(null);

  const playTrack = async (track: TrackData) => {
    if (track.previewUrl) {
      await play(track.previewUrl);
      setCurrentTrack(track);
    } else {
      console.log("This track does not have a preview URL.");
    }
  };

  const pauseTrack = async () => {
    await pause();
  };

  const resumeTrack = async () => {
    if (currentTrack?.previewUrl) {
      await play(currentTrack.previewUrl);
    }
  };

  return (
    <PlayerContext.Provider
      value={{ currentTrack, isPlaying, playTrack, pauseTrack, resumeTrack }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayerContext = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error("usePlayerContext must be used within a PlayerProvider");
  }
  return context;
};
