import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../services/api";

export default function AddProduct() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleAddProduct = async () => {
    if (!productName || !category || !price || !quantity) {
      return Alert.alert("Validation error", "Please fill in the required fields.");
    }

    try {
      await api.post("/products", {
        name: productName,
        category,
        price: Number(price),
        discount: Number(discountPrice) || 0,
        stock: Number(quantity),
        imageUrl,
        description,
      });

      Alert.alert("Success", "Product added successfully.", [
        { text: "OK", onPress: () => router.replace("/(drawer)/(products)/add") },
      ]);
    } catch (error) {
      console.warn(error);
      Alert.alert("Unable to add product.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={28} color="#1E40AF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.heading}>Add Product</Text>
            <Text style={styles.subHeading}>Enter the product details to list a new item.</Text>
          </View>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>Product Image</Text>
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageText}>📷 Paste image URL</Text>
          </View>
          <TextInput placeholder="Image URL" value={imageUrl} onChangeText={setImageUrl} style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Product Details</Text>
          <TextInput placeholder="Product Name" value={productName} onChangeText={setProductName} style={styles.input} />
          <TextInput placeholder="Category" value={category} onChangeText={setCategory} style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pricing</Text>
          <TextInput placeholder="Price" keyboardType="numeric" value={price} onChangeText={setPrice} style={styles.input} />
          <TextInput placeholder="Discount Price" keyboardType="numeric" value={discountPrice} onChangeText={setDiscountPrice} style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Inventory</Text>
          <TextInput placeholder="Available Quantity" keyboardType="numeric" value={quantity} onChangeText={setQuantity} style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <TextInput placeholder="Product Description" multiline numberOfLines={6} value={description} onChangeText={setDescription} style={styles.description} />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleAddProduct}>
          <Text style={styles.buttonText}>Save Product</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7FC",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
  },
  subHeading: {
    color: "#6B7280",
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 15,
    color: "#1F2937",
  },
  imagePlaceholder: {
    height: 160,
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#6366F1",
  },
  imageText: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  description: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 14,
    height: 120,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  button: {
    backgroundColor: "#2563EB",
    height: 58,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
