import { useFonts } from "expo-font";
import { FC, useState } from "react";
import {
  Text,
  View,
  Image,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { useAuth } from "../context/AuthContext";

import Form from "../components/Form";
import Background from "../components/Background";

interface MainProps {
  onComplete: () => void;
}

const Main: FC<MainProps> = ({ onComplete }) => {
  const { login, register } = useAuth();

  const [isRegisterView, setIsRegisterView] = useState(false);
  const [credentials, setCredentials] = useState<{ [key: string]: string }>({
    username: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    BadComa: require("../assets/fonts/BadComa.ttf"),
  });

  const submitCredentials = async () => {
    setIsLoading(true);
    try {
      if (isRegisterView) {
        await register(credentials);
      } else {
        await login(credentials.username, credentials.password);
      }
      onComplete();
    } catch (error) {
      console.error("Authentication error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formFields = [
    {
      name: "username",
      placeholder: "Enter your username",
      autoCapitalize: "none" as const,
      required: true,
    },
    {
      name: "password",
      placeholder: "Enter your password",
      secureTextEntry: true,
      autoCapitalize: "none" as const,
      required: true,
    },
  ];

  if (isLoading || !fontsLoaded) {
    return (
      <Background>
        <ActivityIndicator style={styles.loader} size="large" color="#FFF" />
      </Background>
    );
  }

  const toggleView = () => {
    setIsRegisterView((prev) => !prev);
  };

  return (
    <Background>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.container}
        enableOnAndroid={true}
        extraScrollHeight={20}
        keyboardOpeningTime={0}
      >
        <View style={styles.headerContainer}>
          <Image
            source={require("../assets/images/main-logo.png")}
            style={styles.logo}
          />
        </View>

        <Form
          fields={formFields}
          formData={credentials}
          setFormData={setCredentials}
          onSubmit={submitCredentials}
          containerStyle={styles.formContainer}
          inputStyle={styles.input}
          placeholderTextColor="#A9A9A9"
          buttonStyle={styles.button}
          buttonTextStyle={styles.buttonText}
          buttonLabel={isRegisterView ? "Register" : "Login"}
        />
        <Pressable style={styles.redirectButton} onPress={toggleView}>
          <Text style={styles.redirectText}>
            {isRegisterView
              ? "Already have an account? Log in"
              : "First time here? Sign up"}
          </Text>
        </Pressable>
      </KeyboardAwareScrollView>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  title: {
    fontFamily: "BadComa",
    fontSize: 48,
    color: "#FFFFFF",
    marginTop: 10,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    marginTop: 50,
  },
  formContainer: {
    width: "100%",
    backgroundColor: "transparent",
  },
  input: {
    backgroundColor: "#2C2C2C",
    borderWidth: 1,
    borderColor: "#444444",
    borderRadius: 8,
    padding: 15,
    color: "#FFFFFF",
    width: "100%",
    alignSelf: "center",
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#1DB954",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    height: 50,
    width: "80%",
    marginTop: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  redirectButton: {
    marginTop: 20,
    alignItems: "center",
  },
  redirectText: {
    color: "#A9A9A9",
    fontSize: 14,
    textAlign: "center",
  },
});

export default Main;
