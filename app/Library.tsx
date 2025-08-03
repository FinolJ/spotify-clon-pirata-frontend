import React, { FC, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Background from "../components/Background";
import Header from "../components/Header";
import { Ionicons } from "@expo/vector-icons";

// --- Interfaces y Datos de Ejemplo ---
interface PlaylistItemData {
  id: string;
  name: string;
  owner: string;
  imageUrl: string;
}

const mockPlaylists: PlaylistItemData[] = [
  {
    id: "1",
    name: "My Awesome Mix",
    owner: "David",
    imageUrl:
      "https://i.scdn.co/image/ab67616d0000b2739b1a7c362c3d5c10a3a0b1c2",
  },
  {
    id: "2",
    name: "Workout Jams",
    owner: "David",
    imageUrl:
      "https://i.scdn.co/image/ab67616d0000b2733b1a7c362c3d5c10a3a0b1c2",
  },
];

// --- Componente para cada elemento de la lista ---
const PlaylistItem: FC<{ item: PlaylistItemData }> = ({ item }) => (
  <Pressable style={styles.itemContainer}>
    <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
    <View style={styles.itemTextContainer}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemOwner}>{item.owner}</Text>
    </View>
  </Pressable>
);

// --- Componente Principal de la Biblioteca ---
const LibraryScreen: FC = () => {
  const { user, setUser } = useAuth();
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [playlists, setPlaylists] = useState<PlaylistItemData[]>(mockPlaylists);

  useEffect(() => {
    const loadUsername = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem("username");
        if (storedUsername) {
          setDisplayName(storedUsername);
        }
      } catch (error) {
        console.error("Error loading username:", error);
      }
    };
    loadUsername();
  }, []);

  return (
    <Background>
      <Header title="Your Library" />
      <View style={styles.container}>
        <PlaylistItem
          item={{
            id: "favorites",
            name: "Liked Songs",
            owner: "You",
            imageUrl:
              "https://t.scdn.co/images/3099b3803ad9496896c43f2212ccb38f.png",
          }}
        />
        <FlatList
          data={playlists}
          renderItem={({ item }) => <PlaylistItem item={item} />}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <Text style={styles.listHeader}>Your Playlists</Text>
          }
        />
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  listHeader: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 4,
  },
  itemTextContainer: {
    marginLeft: 15,
  },
  itemName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  itemOwner: {
    color: "#B3B3B3",
    fontSize: 14,
  },
});

export default LibraryScreen;
