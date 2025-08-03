import { FC, useState, useEffect } from "react";
import { StyleSheet, View, ActivityIndicator, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { AuthProvider } from "./context/AuthContext";
import { PlayerProvider } from "./context/PlayerContext"; // Importa el PlayerProvider
import AsyncStorage from "@react-native-async-storage/async-storage";

import Main from "./app/Main";
import Home from "./app/Home";
import Library from "./app/Library";
import Search from "./app/Search";
import { ProfileScreen } from "./app/Profile";
import PlayerBar from "./components/PlayerBar"; // Importa la barra del reproductor

type StackParamList = {
  Main: { setIsLoggedIn: (value: boolean) => void };
  ProfileScreen: { setIsLoggedIn: (value: boolean) => void };
};

const Stack = createStackNavigator<StackParamList>();
const Tab = createBottomTabNavigator();

const HomeNavigator: FC<{ setIsLoggedIn: (value: boolean) => void }> = ({
  setIsLoggedIn,
}) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Main">
      {(props) => <Home {...props} setIsLoggedIn={setIsLoggedIn} />}
    </Stack.Screen>
    <Stack.Screen name="ProfileScreen">
      {(props) => <ProfileScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
    </Stack.Screen>
  </Stack.Navigator>
);

const SearchNavigator: FC<{ setIsLoggedIn: (value: boolean) => void }> = ({
  setIsLoggedIn,
}) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Main">
      {(props) => <Search {...props} setIsLoggedIn={setIsLoggedIn} />}
    </Stack.Screen>
    <Stack.Screen name="ProfileScreen">
      {(props) => <ProfileScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
    </Stack.Screen>
  </Stack.Navigator>
);

const AppTabs: FC<{ setIsLoggedIn: (value: boolean) => void }> = ({
  setIsLoggedIn,
}) => (
  <Tab.Navigator
    initialRouteName="Home"
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: "#FFFFFF",
      tabBarInactiveTintColor: "#909090",
      tabBarStyle: styles.tabBar,
      tabBarIcon: ({ color, size, focused }) => {
        let iconName: keyof typeof Ionicons.glyphMap;
        if (route.name === "Home") {
          iconName = focused ? "home" : "home-outline";
        } else if (route.name === "Search") {
          iconName = focused ? "search" : "search-outline";
        } else {
          iconName = focused ? "library" : "library-outline";
        }
        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen name="Search">
      {() => <SearchNavigator setIsLoggedIn={setIsLoggedIn} />}
    </Tab.Screen>
    <Tab.Screen name="Home">
      {() => <HomeNavigator setIsLoggedIn={setIsLoggedIn} />}
    </Tab.Screen>
    <Tab.Screen name="Library">
      {() => <Library setIsLoggedIn={setIsLoggedIn} />}
    </Tab.Screen>
  </Tab.Navigator>
);

const App: FC = () => {
  const [isReady, setIsReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const userToken = await AsyncStorage.getItem("user");
        if (userToken) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Error checking auth status:", error);
      } finally {
        setIsReady(true);
      }
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#1DB954" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <PlayerProvider>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        <NavigationContainer>
          <View style={{ flex: 1, backgroundColor: "#1A1A1A" }}>
            {isAuthenticated ? (
              <AppTabs setIsLoggedIn={setIsAuthenticated} />
            ) : (
              <Main onComplete={() => setIsAuthenticated(true)} />
            )}
            <PlayerBar />
          </View>
        </NavigationContainer>
      </PlayerProvider>
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "center",
  },
  tabBar: {
    backgroundColor: "#1A1A1A",
    borderTopColor: "#1A1A1A",
    elevation: 10,
  },
});

export default App;
