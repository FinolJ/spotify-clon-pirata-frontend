import { FC, useState, useEffect } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../context/AuthContext";
import Background from "../components/Background";
import Header from "../components/Header";
import { API_ROUTES } from "../config/api";

interface ProfileProps {
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

export const ProfileScreen: FC<ProfileProps> = ({ setIsLoggedIn }) => {
  const { user, logout } = useAuth();

  const [profileData, setProfileData] = useState({
    username: "",
    avatar: "https://via.placeholder.com/200",
  });
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem("username");
        const storedAvatar = await AsyncStorage.getItem("avatar");

        setProfileData({
          username: storedUsername || "Guest",
          avatar: storedAvatar || "https://via.placeholder.com/200",
        });
      } catch (error) {
        console.error("Error loading profile data from AsyncStorage:", error);
      }
    };
    loadProfileData();
  }, []);

  const selectAvatar = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          "Permission Required",
          "Permission to access the media library is needed to change your avatar."
        );
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const newAvatarUri = result.assets[0].uri;
        setProfileData((prev) => ({ ...prev, avatar: newAvatarUri }));

        await AsyncStorage.setItem("avatar", newAvatarUri);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const handleLogout = async () => {
    await logout();

    setIsLoggedIn(false);
  };

  const openDeleteConfirmation = () => setDeleteModalVisible(true);

  const handleConfirmDelete = async () => {
    try {
      await axios.delete(API_ROUTES.user.DELETE_USER, {
        headers: {
          Authorization: `Bearer ${user.accessToken}`,
        },
      });
      await logout();

      setDeleteModalVisible(false);
      setIsLoggedIn(false);
    } catch (error) {
      console.error("Error deleting user data:", error);
    }
  };

  return (
    <Background>
      <Header title="My Profile" />
      <View style={styles.container}>
        <View style={styles.profileHeader}>
          <Image
            style={styles.profileImage}
            source={{ uri: profileData.avatar }}
          />
          <TouchableOpacity style={styles.avatarButton} onPress={selectAvatar}>
            <Text style={styles.avatarButtonText}>Change Avatar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.userInfoContainer}>
          <Text style={styles.usernameLabel}>Logged in as:</Text>
          <Text style={styles.usernameText}>{profileData.username}</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={openDeleteConfirmation}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={isDeleteModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Deletion</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to delete your account? This action cannot
              be undone.
            </Text>
            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => setDeleteModalVisible(false)}
                color="#4CAF50"
              />
              <Button
                title="Delete"
                onPress={handleConfirmDelete}
                color="#F44336"
              />
            </View>
          </View>
        </View>
      </Modal>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 30,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: "#1DB954",
    marginBottom: 15,
  },
  avatarButton: {
    backgroundColor: "#1DB954",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  avatarButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  userInfoContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  usernameLabel: {
    fontSize: 18,
    color: "#B3B3B3",
  },
  usernameText: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  actionsContainer: {
    marginTop: 20,
  },
  logoutButton: {
    backgroundColor: "#282828",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 15,
  },
  logoutButtonText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#D9534F",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalContent: {
    width: "85%",
    padding: 25,
    backgroundColor: "#1E1E1E",
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 15,
  },
  modalMessage: {
    fontSize: 16,
    textAlign: "center",
    color: "#B3B3B3",
    marginBottom: 30,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
});
