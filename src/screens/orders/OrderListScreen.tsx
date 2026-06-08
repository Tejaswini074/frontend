import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { api } from "../../services/api";

type Order = {
  orderId: string;
  customer: string;
  total: number;
  status: string;
};

export default function OrdersListScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = async () => {
    try {
      const response = await api.get<Order[]>("/orders");
      setOrders(response.data);
    } catch (error) {
      console.warn(error);
      Alert.alert("Failed to load orders");
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return { bg: "#DCFCE7", text: "#15803D", icon: "checkmark-circle" };
      case "Shipped":
        return { bg: "#DBEAFE", text: "#0369A1", icon: "plane" };
      case "Pending":
        return { bg: "#FEF3C7", text: "#B45309", icon: "time" };
      default:
        return { bg: "#F3F4F6", text: "#6B7280", icon: "help-circle" };
    }
  };

  const renderOrder = ({ item }: { item: Order }) => {
    const statusColor = getStatusColor(item.status);
    return (
      <TouchableOpacity style={styles.card} onPress={() => router.push(`/orders/details?orderId=${encodeURIComponent(item.orderId)}`)}>
        <View style={styles.cardHeader}>
          <View style={styles.iconBadge}>
            <Ionicons name="receipt-outline" size={24} color="#3B82F6" />
          </View>
          <View style={styles.orderInfo}>
            <Text style={styles.orderId}>{item.orderId}</Text>
            <Text style={styles.customer} numberOfLines={1}>{item.customer}</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color="#9CA3AF" />
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.amount}>₹{item.total.toLocaleString()}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
            <Ionicons name={statusColor.icon as any} size={14} color={statusColor.text} />
            <Text style={[styles.statusText, { color: statusColor.text }]}>{item.status}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Orders</Text>
          <Text style={styles.subheading}>Track and manage orders</Text>
        </View>
      </View>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.orderId}
        renderItem={renderOrder}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="receipt-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyText}>No orders yet</Text>
            <Text style={styles.emptySubtext}>Your orders will appear here</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  header: {
    backgroundColor: "#1E40AF",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  subheading: {
    color: "#BFDBFE",
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  customer: {
    marginTop: 3,
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "500",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amount: {
    fontSize: 18,
    fontWeight: "800",
    color: "#3B82F6",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  statusText: {
    fontWeight: "600",
    fontSize: 12,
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
