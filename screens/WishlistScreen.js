import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import ProductCard from "../components/ProductCard";
import { WishlistContext } from "../context/WishlistContext";

export default function WishlistScreen({ navigation }) {
  const { wishlist } = useContext(WishlistContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wishlist</Text>

      {wishlist.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Belum ada produk di Wishlist
          </Text>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              onPress={() =>
                navigation.navigate("Detail", {
                  product: item,
                })
              }
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 15,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
  },
});