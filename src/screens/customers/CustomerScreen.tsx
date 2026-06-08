import React, { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, RefreshControl, TextInput, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../services/api";
import { useRouter } from "expo-router";
type Customer = {
    customerId: string;
    name: string;
    email: string;
    orders: number;
    totalSpent: number;
};

export default function CustomerScreen() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");

    const loadCustomers = async () => {
        try {
            const response = await api.get<Customer[]>("/customers");
            setCustomers(response.data);
        } catch (error) {
            console.warn(error);
            Alert.alert("Failed to load customers");
        }
    };
    const totalCustomers = customers.length;

    const totalOrders = customers.reduce(
        (sum, item) => sum + item.orders,
        0
    ); const onRefresh = async () => {
        setRefreshing(true);
        await loadCustomers();
        setRefreshing(false);
    };

    const totalRevenue = customers.reduce(
        (sum, item) => sum + item.totalSpent,
        0
    );
    useEffect(() => {
        loadCustomers();
    }, []);
    const filteredCustomers = useMemo(() => {
        return customers.filter(
            (item) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.customerId.toLowerCase().includes(search.toLowerCase())
        );
    }, [customers, search]);
    const renderCustomer = ({ item }: { item: Customer }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() =>
                router.push({
                    pathname: "/customers/details" as any,
                    params: { customerId: item.customerId, },
                })
}
        >
            <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={24} color="#2563EB" />
                </View>

                <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.name}>
                        {item.name}
                    </Text>

                    <Text style={styles.id}>
                        {item.customerId}
                    </Text>

                    <Text style={styles.email}>
                        {item.email}
                    </Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>
                        {item.orders}
                    </Text>

                    <Text style={styles.statLabel}>
                        Orders
                    </Text>
                </View>

                <View style={styles.statBox}>
                    <Text style={styles.statValue}>
                        ₹{item.totalSpent.toLocaleString()}
                    </Text>

                    <Text style={styles.statLabel}>
                        Spent
                    </Text>
                </View>
            </View>
        </TouchableOpacity >
    );

return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.heading}>
                Customers
            </Text>

            <Text style={styles.subHeading}>
                Manage customer relationships
            </Text>
        </View>

        <View style={styles.statsContainer}>
            <View style={styles.statsCard}>
                <Text style={styles.statsNumber}>
                    {totalCustomers}
                </Text>
                <Text style={styles.statsLabel}>
                    Customers
                </Text>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.statsNumber}>
                    {totalOrders}
                </Text>
                <Text style={styles.statsLabel}>
                    Orders
                </Text>
            </View>

            <View style={styles.statsCard}>
                <Text style={styles.statsNumber}>
                    ₹{Math.round(totalRevenue / 1000)}K
                </Text>
                <Text style={styles.statsLabel}>
                    Revenue
                </Text>
            </View>
        </View>

        <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#6B7280" />

            <TextInput
                placeholder="Search customers..."
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
            />
        </View>

        <FlatList
            data={filteredCustomers}
            keyExtractor={(item) => item.customerId}
            renderItem={renderCustomer}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 16, }}
            ListEmptyComponent={
                <View style={styles.emptyState}>
                    <Ionicons name="people-outline" size={80} color="#CBD5E1" />
                    <Text style={styles.emptyText}>
                        No Customers Found
                    </Text>
                </View>
            }
        />
    </View>
);
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#1E40AF",
        padding: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
    },

    subHeading: {
        color: "#BFDBFE",
        marginTop: 5,
    },
    emptyState: {
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 80,
    },
    statsLabel: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 4,
        fontWeight: "500",
    },
    emptyText: {
        fontSize: 18,
        fontWeight: "600",
        color: "#6B7280",
        marginTop: 16,
    },
    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        margin: 16,
    },

    statsCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginHorizontal: 4,
        alignItems: "center",

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.06,
        shadowRadius: 8,

        elevation: 4,
    },

    statsNumber: {
        fontSize: 20,
        fontWeight: "700",
        color: "#2563EB",
    },
    searchBox: {
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginBottom: 15,
        borderRadius: 16,
        paddingHorizontal: 15,
        height: 55,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 8,

        elevation: 3,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
    },

    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#EFF6FF",
        justifyContent: "center",
        alignItems: "center",
    },

    email: {
        color: "#6B7280",
        fontSize: 12,
        marginTop: 2,
    },
    container: {
        flex: 1,
        backgroundColor: "#F4F7FC",
    },
    heading: {
        fontSize: 28,
        fontWeight: "700",
        color: "#FFFFFF",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,

        elevation: 4,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    name: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
    },
    id: {
        color: "#6B7280",
        marginTop: 4,
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    statBox: {
        width: "48%",
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        padding: 12,
        alignItems: "center",
    },
    statValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
    },
    statLabel: {
        color: "#6B7280",
        marginTop: 6,
    },
});