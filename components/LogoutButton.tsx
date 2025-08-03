import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";

interface SignOutButtonProps {
  onSignOut?: () => void;
}

const SignOutButton: React.FC<SignOutButtonProps> = ({ onSignOut }) => {
  const { logout } = useAuth();

  const handleSignOut = async () => {
    try {
      await logout();
      if (onSignOut) {
        onSignOut();
      }
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <Pressable style={styles.buttonContainer} onPress={handleSignOut}>
      <Text style={styles.buttonLabel}>Log Out</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#1DB954",
    borderRadius: 25,
    alignItems: "center",
    alignSelf: "center",
    minWidth: 120,
  },
  buttonLabel: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default SignOutButton;
