import { useEffect, useState } from "react";
import { View, StyleSheet, Text, Image, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useFonts } from "expo-font";

interface TopBarProps {
  title?: string;
  backgroundColor?: string;
}

const TopBar: React.FC<TopBarProps> = ({ backgroundColor, title }) => {
  const navigation = useNavigation();
  const [userAvatar, setUserAvatar] = useState<string | null>(null);

  const [fontsLoaded] = useFonts({
    FigtreeBold: require("../assets/fonts/Figtree-Bold.ttf"),
  });

  useEffect(() => {
    const fetchAvatar = async () => {
      try {
        const storedAvatar = await AsyncStorage.getItem("avatar");
        if (storedAvatar) setUserAvatar(storedAvatar);
      } catch (error) {
        console.error("Error loading avatar from AsyncStorage:", error);
      }
    };

    fetchAvatar();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <View
      style={[
        styles.headerContainer,
        backgroundColor ? { backgroundColor } : null,
      ]}
    >
      <Text style={styles.title}>{title || "Header"}</Text>
      <Pressable onPress={() => navigation.navigate("ProfileScreen")}>
        {userAvatar ? (
          <Image
            source={{
              uri: userAvatar,
            }}
            style={styles.image}
          />
        ) : (
          <Image
            source={require("../assets/icons/user-icon-circle.png")}
            style={styles.image}
          />
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    height: 90,
    paddingHorizontal: 20,
    backgroundColor: "#1A1A1A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontFamily: "FigtreeBold",
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default TopBar;
