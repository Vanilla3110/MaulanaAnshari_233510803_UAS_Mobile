import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { loginUser } from "../services/api";

export default function LoginScreen({ onLoginSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Username DummyJSON
  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const validate = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Nama wajib diisi");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Format email tidak valid");
      return false;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password minimal 6 karakter");
      return false;
    }

    return true;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      await loginUser(username, password);

      Alert.alert("Berhasil", "Login berhasil!");

      onLoginSuccess();
    } catch (error) {
      Alert.alert("Login Gagal", "Username atau Password salah");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>KampusMarket</Text>

      <Text style={styles.subtitle}>
        Login untuk melanjutkan
      </Text>

      <CustomInput
        placeholder="Nama"
        value={name}
        onChangeText={setName}
      />

      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <CustomInput
        placeholder="Username DummyJSON"
        value={username}
        onChangeText={setUsername}
      />

      <CustomInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title="Login"
        onPress={handleLogin}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2563EB",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 25,
    color: "#666",
  },
});