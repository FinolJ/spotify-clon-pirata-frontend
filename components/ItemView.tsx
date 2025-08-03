import React, { useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";
import { useFonts } from "expo-font";

export interface ItemData {
  id: string;
  release_date?: string;
  type: string;
  album: string;
  artist: string;
  imageUrl: string;
}

interface ItemCardProps {
  data: ItemData;
  viewType?: "one" | "two" | "three";
}

const ItemCard: React.FC<ItemCardProps> = ({ data, viewType = "one" }) => {
  const {
    album = "Unknown Album",
    imageUrl = "",
    artist = "Unknown Artist",
  } = data;
  const [imageLoaded, setImageLoaded] = useState(false);

  const [fontsLoaded] = useFonts({
    FigtreeRegular: require("../assets/fonts/Figtree-Regular.ttf"),
    FigtreeMedium: require("../assets/fonts/Figtree-Medium.ttf"),
    FigtreeBold: require("../assets/fonts/Figtree-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const getStyles = () => {
    switch (viewType) {
      case "two":
        return {
          container: styles.containerTwo,
          image: styles.imageTwo,
          track: styles.trackTwo,
          artist: styles.artistTwo,
        };
      case "three":
        return {
          container: styles.containerThree,
          image: styles.imageThree,
          track: styles.trackThree,
          artist: styles.artistThree,
        };
      default: // one
        return {
          container: styles.containerOne,
          image: styles.imageOne,
          track: styles.trackOne,
          artist: styles.artistOne,
        };
    }
  };

  const selectedStyles = getStyles();

  return (
    <View style={selectedStyles.container}>
      <View style={styles.imageWrapper}>
        {!imageLoaded && (
          <ActivityIndicator style={styles.loader} size="small" color="#FFF" />
        )}
        <Image
          source={{ uri: imageUrl || "https://via.placeholder.com/150" }}
          style={[selectedStyles.image, { opacity: imageLoaded ? 1 : 0 }]}
          onLoad={() => setImageLoaded(true)}
        />
      </View>
      <View style={viewType === "three" ? styles.wrapperThree : {}}>
        <Text
          style={selectedStyles.track}
          numberOfLines={viewType === "two" ? 2 : 1}
          ellipsizeMode="tail"
        >
          {album}
        </Text>
        {viewType !== "two" && (
          <Text
            style={selectedStyles.artist}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {artist}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageWrapper: { justifyContent: "center", alignItems: "center" },
  loader: { position: "absolute", zIndex: 1 },
  containerOne: { width: 120, overflow: "hidden" },
  imageOne: { width: "100%", height: 110, borderRadius: 5 },
  trackOne: {
    fontFamily: "FigtreeMedium",
    color: "#FFF",
    fontSize: 14,
    marginTop: 5,
  },
  artistOne: { fontFamily: "FigtreeRegular", fontSize: 12, color: "#909090" },
  containerTwo: {
    flexDirection: "row",
    width: 180,
    backgroundColor: "#333333",
    borderRadius: 5,
  },
  imageTwo: { width: 60, height: 60, borderRadius: 5 },
  trackTwo: {
    paddingHorizontal: 10,
    width: 120,
    fontFamily: "FigtreeBold",
    color: "#FFF",
    fontSize: 14,
    alignSelf: "center",
  },
  artistTwo: { display: "none" },
  // --- Vista Tres ---
  containerThree: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  imageThree: { width: 50, height: 50 },
  wrapperThree: { flex: 1, paddingHorizontal: 10 },
  trackThree: { fontFamily: "FigtreeMedium", color: "#FFF", fontSize: 16 },
  artistThree: { fontFamily: "FigtreeRegular", color: "#909090", fontSize: 12 },
});

export default ItemCard;
