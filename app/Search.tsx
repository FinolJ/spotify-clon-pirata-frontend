import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  FlatList,
  Image,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { FC, useState } from "react";
import axios from "axios";
import Background from "../components/Background";
import Header from "../components/Header";
import Filter from "../components/Filter";
import { usePlayerContext, TrackData } from "../context/PlayerContext"; // Importa el contexto y el tipo

interface SearchProps {
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

const SearchResultItem: FC<{ item: TrackData; filter: string }> = ({
  item,
  filter,
}) => {
  const { playTrack } = usePlayerContext();

  const handlePress = () => {
    if (item.type === "track") {
      playTrack(item);
    }
  };

  return (
    <Pressable style={styles.itemContainer} onPress={handlePress}>
      <Image
        style={styles.itemImage}
        source={{ uri: item.imageUrl || "https://via.placeholder.com/150" }}
      />
      <View style={styles.textContainer}>
        <Text style={styles.textPrimary}>{item.name}</Text>
        {item.artist && <Text style={styles.textSecondary}>{item.artist}</Text>}
      </View>
      {item.type === "track" && (
        <Pressable onPress={() => console.log("Add to playlist:", item.id)}>
          <View style={styles.addButton}>
            <Text style={styles.addButtonText}>+</Text>
          </View>
        </Pressable>
      )}
    </Pressable>
  );
};

const SearchScreen: FC<SearchProps> = () => {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState<string>("Track");
  const [searchState, setSearchState] = useState<{
    query: string;
    results: TrackData[];
  }>({
    query: "",
    results: [],
  });

  const performSearch = async (currentQuery: string) => {
    if (!currentQuery.trim()) {
      setSearchState({ ...searchState, results: [] });
      return;
    }
    try {
      const response = await axios.get("https://api.spotify.com/v1/search", {
        params: { q: currentQuery, type: activeFilter.toLowerCase() },
        headers: { Authorization: `Bearer ${user.spotifyAccessToken}` },
      });

      const items =
        response.data[activeFilter.toLowerCase() + "s"]?.items || [];

      const formattedData = items
        .map((item: any): TrackData | null => {
          switch (activeFilter) {
            case "Track":
              return {
                id: item.id,
                type: item.type,
                name: item.name,
                artist: item.artists[0]?.name,
                imageUrl: item.album?.images[0]?.url,
                previewUrl: item.preview_url, // URL de la canción
              };
            case "Album":
              return {
                id: item.id,
                type: item.type,
                name: item.name,
                artist: item.artists[0]?.name,
                imageUrl: item.images[0]?.url,
              };
            case "Artist":
              return {
                id: item.id,
                type: item.type,
                name: item.name,
                imageUrl: item.images[0]?.url,
              };
            default:
              return null;
          }
        })
        .filter((item): item is TrackData => item !== null);

      setSearchState((prevState) => ({ ...prevState, results: formattedData }));
    } catch (error) {
      console.error("Error fetching search data:", error);
    }
  };

  const handleFilterSelect = (filter: string) => {
    setActiveFilter(filter);
    if (searchState.query) {
      performSearch(searchState.query);
    }
  };

  return (
    <Background>
      <Header title="Search" />
      <Filter
        options={["Track", "Album", "Artist"]}
        onSelect={handleFilterSelect}
      />
      <TextInput
        style={styles.searchInput}
        placeholder={`Search for a ${activeFilter}...`}
        placeholderTextColor="#888"
        value={searchState.query}
        onChangeText={(text) => setSearchState({ ...searchState, query: text })}
        onSubmitEditing={() => performSearch(searchState.query)}
      />

      <FlatList
        data={searchState.results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SearchResultItem item={item} filter={activeFilter} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Search for your favorite music.
            </Text>
          </View>
        }
      />
    </Background>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    backgroundColor: "#2C2C2C",
    borderRadius: 8,
    padding: 12,
    marginVertical: 10,
    marginHorizontal: 20,
    fontSize: 16,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#444444",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  textPrimary: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  textSecondary: {
    color: "#B3B3B3",
    fontSize: 14,
  },
  addButton: {
    backgroundColor: "transparent",
    borderRadius: 50,
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#888",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 22,
  },
  emptyContainer: {
    flex: 1,
    marginTop: 50,
    alignItems: "center",
  },
  emptyText: {
    color: "#B3B3B3",
    fontSize: 16,
  },
});

export default SearchScreen;
