import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import CustomButton from "../components/CustomButton";
import { WishlistContext } from "../context/WishlistContext";

export default function DetailScreen({ route }) {
  const { product } = route.params;
  const { addWishlist } = useContext(WishlistContext);

  const handleWishlist = () => {
    addWishlist(product);
    Alert.alert(
      "Berhasil",
      "Produk berhasil ditambahkan ke Wishlist."
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>

        <Text style={styles.price}>${product.price}</Text>

        <View style={styles.infoContainer}>
          <Text style={styles.info}>
            ⭐ Rating : {product.rating}
          </Text>

          <Text style={styles.info}>
            📦 Stock : {product.stock}
          </Text>

          <Text style={styles.info}>
            🏷️ Kategori : {product.category}
          </Text>
        </View>

        <Text style={styles.descriptionTitle}>
          Deskripsi Produk
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <CustomButton
          title="Tambah ke Wishlist ❤️"
          onPress={handleWishlist}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 20,
  },

  infoContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
    color: "#444",
  },

  descriptionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    marginBottom: 25,
    textAlign: "justify",
  },
});