import React, { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, TextInput, Image, TouchableOpacity, StyleSheet, Alert, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { api } from "../../services/api";

type Product = {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    imageUrl?: string;
};

export default function ProductListScreen() {
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const loadProducts = async () => {
        try {
            const response = await api.get<Product[]>("/products");
            setProducts(response.data);
        } catch (error) {
            console.warn(error);
            Alert.alert("Failed to load products");
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadProducts();
        setRefreshing(false);
    };
    const totalProducts = products.length;

    const lowStockProducts = products.filter(
        (item) => item.stock > 0 && item.stock <= 10
    ).length;

    const outOfStockProducts = products.filter(
        (item) => item.stock === 0
    ).length;
    const filteredProducts = useMemo(() => {
        return products.filter(
            (item) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.category.toLowerCase().includes(search.toLowerCase())
        );
    }, [products, search]);
    const handleDelete = (id: number) => {
        Alert.alert("Delete Product", "Are you sure? This action cannot be undone.", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    try {
                        await api.delete(`/products/${id}`);
                        setProducts((prev) => prev.filter((item) => item.id !== id));
                        Alert.alert("Success", "Product deleted successfully");
                    } catch (error) {
                        console.warn(error);
                        Alert.alert("Unable to delete product.");
                    }
                },
            },
        ]);
    };

    const renderProduct = ({ item }: { item: Product }) => (
        <View style={styles.cardWrapper}>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="cube-outline" size={32} color="#3B82F6" />
                    </View>
                    <View style={styles.productInfo}>
                        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.category}>{item.category}</Text>
                        <View style={styles.stockContainer}>
                            <View style={[styles.stockBadge, item.stock > 10 ? styles.stockGood : styles.stockLow]}>
                                <Text style={styles.stockText}>Stock: {item.stock}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.priceSection}>
                        <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
                    </View>
                </View>
                <View style={styles.divider} />
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={styles.editBtn}
                        onPress={() => router.push(`/products/edit?productId=${item.id}`)}
                    >
                        <Ionicons name="create-outline" size={16} color="#fff" />
                        <Text style={styles.btnText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
                        <Ionicons name="trash-outline" size={16} color="#fff" />
                        <Text style={styles.btnText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>
                        Product Inventory
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Manage products and stock
                    </Text>
                </View>

                <TouchableOpacity style={styles.headerIcon}>
                    <Ionicons
                        name="notifications-outline"
                        size={24}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
                <View style={styles.statsCard}>
                    <Ionicons
                        name="cube-outline"
                        size={24}
                        color="#2563EB"
                    />

                    <Text style={styles.statsNumber}>
                        {totalProducts}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Products
                    </Text>
                </View>

                <View style={styles.statsCard}>
                    <Ionicons
                        name="alert-circle-outline"
                        size={24}
                        color="#F59E0B"
                    />

                    <Text style={styles.statsNumber}>
                        {lowStockProducts}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Low Stock
                    </Text>
                </View>

                <View style={styles.statsCard}>
                    <Ionicons
                        name="close-circle-outline"
                        size={24}
                        color="#EF4444"
                    />

                    <Text style={styles.statsNumber}>
                        {outOfStockProducts}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Out of Stock
                    </Text>
                </View>
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
                <Ionicons
                    name="search"
                    size={20}
                    color="#6B7280"
                />

                <TextInput
                    placeholder="Search by name or category..."
                    placeholderTextColor="#9CA3AF"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.searchInput}
                />
            </View>

            {/* Products */}
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderProduct}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingBottom: 120,
                }}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons
                            name="cube-outline"
                            size={80}
                            color="#D1D5DB"
                        />

                        <Text style={styles.emptyText}>
                            No Products Found
                        </Text>

                        <Text style={styles.emptySubtext}>
                            Add your first product to start selling
                        </Text>
                    </View>
                }
            />

            {/* Floating Add Button */}
            <TouchableOpacity
                style={styles.floatingButton}
                onPress={() => router.push("/products/add")}
            >
                <Ionicons
                    name="add"
                    size={32}
                    color="#fff"
                />
            </TouchableOpacity>
        </View>
    );

}

const styles = StyleSheet.create({
    headerIcon: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
    searchBox: {
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: -20,
        marginBottom: 15,
        borderRadius: 16,
        paddingHorizontal: 15,
        height: 55,
        elevation: 4,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
    }, statsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 16,
        marginTop: 15,
        marginBottom: 15,
    },

    statsCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        paddingVertical: 16,
        marginHorizontal: 4,
        alignItems: "center",
        elevation: 3,
    },

    statsNumber: {
        fontSize: 22,
        fontWeight: "700",
        color: "#2563EB",
    },

    statsLabel: {
        marginTop: 5,
        color: "#6B7280",
        fontSize: 12,
    }, floatingButton: {
        position: "absolute",
        right: 20,
        bottom: 25,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#2563EB",
        justifyContent: "center",
        alignItems: "center",
        elevation: 8,
        shadowColor: "#2563EB",
        shadowOpacity: 0.3,
        shadowRadius: 10,
    }, productImage: {
        width: "100%",
        height: "100%",
        borderRadius: 12,
    },
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
    header: {
        backgroundColor: "#1E40AF",
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 30,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: "800",
        color: "#fff",
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        color: "#BFDBFE",
        fontSize: 14,
        marginTop: 4,
        fontWeight: "500",
    },
    addBtn: {
        backgroundColor: "#3B82F6",
        width: 52,
        height: 52,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#3B82F6",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    cardWrapper: {
        marginBottom: 12,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    cardContent: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: "#EFF6FF",
        justifyContent: "center",
        alignItems: "center",
    },
    productInfo: {
        flex: 1,
        marginLeft: 14,
    },
    productName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },
    category: {
        color: "#6B7280",
        fontSize: 13,
        marginTop: 3,
        fontWeight: "500",
    },
    stockContainer: {
        marginTop: 8,
    },
    stockBadge: {
        alignSelf: "flex-start",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    stockGood: {
        backgroundColor: "#DCFCE7",
    },
    stockLow: {
        backgroundColor: "#FEF3C7",
    },
    stockText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#374151",
    },
    priceSection: {
        justifyContent: "center",
        alignItems: "flex-end",
    },
    price: {
        fontSize: 18,
        fontWeight: "800",
        color: "#3B82F6",
    },
    divider: {
        height: 1,
        backgroundColor: "#E5E7EB",
    },
    buttonRow: {
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 10,
    },
    editBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#3B82F6",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
        flex: 1,
        justifyContent: "center",
    },
    deleteBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#EF4444",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
        flex: 1,
        justifyContent: "center",
    },
    btnText: {
        color: "#fff",
        marginLeft: 6,
        fontWeight: "600",
        fontSize: 13,
    },
    emptyState: {
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 80,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: "600",
        color: "#6B7280",
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 13,
        color: "#9CA3AF",
        marginTop: 6,
    },
});
