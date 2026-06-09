import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "../../services/api";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  discount: number;
  stock: number;
  imageUrl: string;
  description: string;
};

export default function EditProductScreen() {
  const queryParams = useLocalSearchParams();
  const productId = Array.isArray(queryParams.productId) ? queryParams.productId[0] : queryParams.productId;
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (!productId) return;
      try {
        const response = await api.get<Product>(`/products/${productId}`);
        const loaded = response.data;
        setProduct(loaded);
        setName(loaded.name);
        setCategory(loaded.category);
        setPrice(String(loaded.price));
        setDiscount(String(loaded.discount));
        setStock(String(loaded.stock));
        setImageUrl(loaded.imageUrl);
        setDescription(loaded.description);
      } catch (error) {
        console.warn(error);
        Alert.alert("Unable to load product.");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [productId]);

  const handleUpdateProduct = async () => {
    if (!productId) return;
    setLoading(true);
    try {
      await api.put(`/products/${productId}`, {
        name,
        category,
        price: Number(price),
        discount: Number(discount) || 0,
        stock: Number(stock),
        imageUrl,
        description,
      });
      Alert.alert("Success", "Product updated successfully.", [
        { text: "OK", onPress: () => router.replace("/(drawer)/(products)") },
      ]);
    } catch (error) {
      console.warn(error);
      Alert.alert("Unable to update product.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!productId) return;
    Alert.alert("Delete Product", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          setLoading(true);
          try {
            await api.delete(`/products/${productId}`);
            Alert.alert("Deleted", "Product removed from inventory.", [
              { text: "OK", onPress: () => router.replace("/(drawer)/(products)") },
            ]);
          } catch (error) {
            console.warn(error);
            Alert.alert("Unable to delete product.");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  if (loading && !product) {
    return (
      <View style={styles.loadingContainer}>
        <Ionicons name="hourglass" size={48} color="#3B82F6" />
        <Text style={styles.loadingText}>Loading product...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Product not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={28} color="#1E40AF" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Edit Product</Text>
            <Text style={styles.subtitle}>Update product information</Text>
          </View>
        </View>

        <View style={styles.imageCard}>
          {imageUrl ? (
            <View style={styles.imagePreview}>
              <Ionicons name="image" size={64} color="#3B82F6" />
            </View>
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="image-outline" size={48} color="#9CA3AF" />
              <Text style={styles.placeholderText}>No image</Text>
            </View>
          )}
          <Text style={styles.imageUrlLabel}>Image URL</Text>
          <TextInput style={styles.input} placeholder="https://example.com/image.jpg" placeholderTextColor="#D1D5DB" value={imageUrl} onChangeText={setImageUrl} />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle-outline" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Details</Text>
          </View>
          <TextInput style={styles.input}
            placeholder="Product Name"
            placeholderTextColor="#D1D5DB"
            value={name}
            onChangeText={setName} />
          <TextInput style={styles.input}
            placeholder="Category"
            placeholderTextColor="#D1D5DB"
            value={category}
            onChangeText={setCategory} />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="pricetag-outline" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Pricing</Text>
          </View>
          <TextInput style={styles.input}
            placeholder="Price (₹)"
            placeholderTextColor="#D1D5DB"
            keyboardType="decimal-pad"
            value={price}
            onChangeText={setPrice} />
          <TextInput style={styles.input}
            placeholder="Discount (₹)"
            placeholderTextColor="#D1D5DB"
            keyboardType="decimal-pad"
            value={discount}
            onChangeText={setDiscount} />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="cube-outline" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Inventory</Text>
          </View>
          <TextInput style={styles.input} placeholder="Stock Quantity" placeholderTextColor="#D1D5DB" keyboardType="number-pad" value={stock} onChangeText={setStock} />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="document-text-outline" size={24} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <TextInput style={styles.description} multiline value={description} onChangeText={setDescription} placeholder="Product Description" placeholderTextColor="#D1D5DB" />
        </View>

        <TouchableOpacity style={[styles.updateButton, loading && styles.buttonDisabled]} onPress={handleUpdateProduct} disabled={loading}>
          <Ionicons name="checkmark-done" size={20} color="#fff" />
          <Text style={styles.updateButtonText}>{loading ? "Updating..." : "Update Product"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.deleteButton, loading && styles.buttonDisabled]} onPress={handleDeleteProduct} disabled={loading}>
          <Ionicons name="trash-outline" size={20} color="#fff" />
          <Text style={styles.updateButtonText}>Delete Product</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollView: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },
  loadingText: {
    color: "#6B7280",
    fontSize: 16,
    marginTop: 12,
    fontWeight: "500",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    color: "#6B7280",
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  imageCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  imagePreview: {
    height: 140,
    backgroundColor: "#F0F9FF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  imagePlaceholder: {
    height: 140,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
  },
  placeholderText: {
    color: "#9CA3AF",
    marginTop: 8,
    fontWeight: "500",
  },
  imageUrlLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    height: 48,
    marginBottom: 10,
    fontSize: 15,
    color: "#111827",
  },
  description: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    height: 110,
    textAlignVertical: "top",
    fontSize: 15,
    color: "#111827",
  },
  updateButton: {
    backgroundColor: "#3B82F6",
    height: 52,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  deleteButton: {
    backgroundColor: "#EF4444",
    height: 52,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  updateButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
});
