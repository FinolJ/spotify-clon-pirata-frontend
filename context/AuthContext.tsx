import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { API_ROUTES } from "../config/api";
import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { ErrorModal } from "../components/Modal";

interface AuthContextType {
  user: any;
  register: (form: { [key: string]: string }) => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<any>>;
}

interface AuthProviderProps {
  children: React.ReactNode;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const displayError = (error: any) => {
    const message =
      error.response?.data?.message || "An unknown error occurred.";
    setError(message);
  };

  const register = async (form: { [key: string]: string }) => {
    try {
      const response = await axios.post(API_ROUTES.auth.REGISTER, form);
      setUser(response.data);
    } catch (err) {
      displayError(err);
      throw err;
    }
  };

  const login = async (username: string, password: string) => {
    try {
      const response = await axios.post(API_ROUTES.auth.LOGIN, {
        username,
        password,
      });
      setUser(response.data);

      await AsyncStorage.setItem("user", JSON.stringify(response.data));
      await AsyncStorage.setItem("username", username);
    } catch (err) {
      displayError(err);
      throw err;
    }
  };

  const logout = async () => {
    setUser(null);

    await Promise.all([
      AsyncStorage.removeItem("user"),
      AsyncStorage.removeItem("username"),
      AsyncStorage.removeItem("avatar"),
    ]);
  };

  const setStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error("Failed to load user from storage:", e);
    }
  };

  useEffect(() => {
    setStoredUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, register, login, logout, setUser }}>
      {children}
      <ErrorModal
        visible={!!error}
        message={error || ""}
        onClose={() => setError(null)}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
