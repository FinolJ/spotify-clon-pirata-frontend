import { useFonts } from "expo-font";
import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";

interface FilterOptionProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

const FilterOption: React.FC<FilterOptionProps> = ({
  label,
  isActive,
  onPress,
}) => {
  const [fontsLoaded] = useFonts({
    FigtreeRegular: require("../assets/fonts/Figtree-Regular.ttf"),
    FigtreeBold: require("../assets/fonts/Figtree-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.optionButton, isActive && styles.activeOptionButton]}
      onPress={onPress}
    >
      <Text style={[styles.optionText, isActive && styles.activeOptionText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

interface FilterProps {
  options: string[];
  onSelect?: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onSelect }) => {
  const [activeFilter, setActiveFilter] = useState<string | null>(
    options[0] || null
  );

  const handleSelection = (option: string) => {
    setActiveFilter(option);
    if (onSelect) {
      onSelect(option);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={options}
        horizontal
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <FilterOption
            label={item}
            isActive={item === activeFilter}
            onPress={() => handleSelection(item)}
          />
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    height: 50,
  },
  optionButton: {
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#282828",
    borderRadius: 25,
    height: 32,
  },
  activeOptionButton: {
    backgroundColor: "#1DB954",
  },
  optionText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "FigtreeRegular",
  },
  activeOptionText: {
    color: "#FFFFFF",
    fontFamily: "FigtreeBold",
  },
});

export default Filter;
