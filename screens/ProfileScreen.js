import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from "react-native";

import CustomButton from "../components/CustomButton";

export default function ProfileScreen({ onLogout }) {

  const handleLogout = () => {

    Alert.alert(
      "Logout",
      "Yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Logout",
          onPress: onLogout,
        },
      ]
    );

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Profil Saya
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>Nama</Text>
        <Text style={styles.value}>Ari Noah</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>ari@gmail.com</Text>

        <Text style={styles.label}>Aplikasi</Text>
        <Text style={styles.value}>
          KampusMarket v1.0
        </Text>

      </View>

      <CustomButton
        title="Logout"
        onPress={handleLogout}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F4F6F8",
    padding:20
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    color:"#2563EB",
    marginBottom:20
  },

  card:{
    backgroundColor:"#fff",
    padding:20,
    borderRadius:10,
    marginBottom:20,
    elevation:3
  },

  label:{
    color:"#666",
    marginTop:10
  },

  value:{
    fontSize:18,
    fontWeight:"bold"
  }

});