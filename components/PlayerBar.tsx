import React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePlayerContext } from "../context/PlayerContext";

const PlayerBar: React.FC = () => {
  const { currentTrack, isPlaying, pauseTrack, resumeTrack } =
    usePlayerContext();

  if (!currentTrack) {
    return null;
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      resumeTrack();
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: currentTrack.imageUrl || "https://via.placeholder.com/150",
        }}
        style={styles.albumArt}
      />
      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle} numberOfLines={1}>
          {currentTrack.name}
        </Text>
        <Text style={styles.trackArtist} numberOfLines={1}>
          {currentTrack.artist}
        </Text>
      </View>
      <Pressable onPress={handlePlayPause} style={styles.controlButton}>
        <Ionicons
          name={isPlaying ? "pause-circle" : "play-circle"}
          size={32}
          color="white"
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 90, // Ajusta esta altura para que quede por encima de tu barra de navegación
    left: 10,
    right: 10,
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 8,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  albumArt: {
    width: 44,
    height: 44,
    borderRadius: 6,
  },
  trackInfo: {
    flex: 1,
    marginLeft: 10,
    justifyContent: "center",
  },
  trackTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  trackArtist: {
    color: "#B3B3B3",
    fontSize: 12,
  },
  controlButton: {
    marginLeft: 10,
    padding: 5,
  },
});

export default PlayerBar;
