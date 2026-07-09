import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
      />

      <Text numberOfLines={2} style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.price}>
        ${item.price}
      </Text>

      <Text>
        ⭐ {item.rating}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 10,
    padding: 10,
    borderRadius: 12,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 170,
    borderRadius: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },

  price: {
    color: "#2563EB",
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 5,
  },
});