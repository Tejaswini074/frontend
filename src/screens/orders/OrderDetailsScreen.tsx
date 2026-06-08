import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "../../services/api";

type OrderItem = {
  name: string;
  qty: number;
  price: number;
};

type OrderDetails = {
  orderId: string;
  customer: string;
  status: string;
  paymentMethod: string;
  total: number;
  address: string;
  items: OrderItem[];
};

export default function OrderDetailsScreen() {
  const queryParams = useLocalSearchParams();
  const orderId = Array.isArray(queryParams.orderId) ? queryParams.orderId[0] : queryParams.orderId;
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      if (!orderId) return;
      try {
        const response = await api.get<OrderDetails>(`/orders/${encodeURIComponent(orderId)}`);
        setOrder(response.data);
      } catch (error) {
        console.warn(error);
        Alert.alert("Unable to load order details.");
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [orderId]);

  const handleUpdateStatus = async () => {
    if (!order) return;

    const nextStatus = order.status === "Pending" ? "Shipped" : order.status === "Shipped" ? "Delivered" : "Delivered";
    setLoading(true);
    try {
      const response = await api.patch(`/orders/${encodeURIComponent(order.orderId)}`, { status: nextStatus });
      setOrder(response.data);
      Alert.alert("Updated", `Order status updated to ${nextStatus}`);
    } catch (error) {
      console.warn(error);
      Alert.alert("Unable to update status.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !order) {
    return (
      <View style={styles.loadingContainer}>
        <Ionicons name="hourglass" size={48} color="#3B82F6" />
        <Text style={styles.loadingText}>Loading order...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Order not found</Text>
      </View>
    );
  }

  const statusColor = order.status === "Delivered" ? "#22C55E" : order.status === "Shipped" ? "#3B82F6" : "#F59E0B";
  const statusIcon = order.status === "Delivered" ? "checkmark-circle" : order.status === "Shipped" ? "plane" : "time";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.orderHeaderCard}>
        <View style={styles.orderIdSection}>
          <Text style={styles.orderId}>{order.orderId}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Ionicons name={statusIcon as any} size={16} color="#fff" />
            <Text style={styles.statusBadgeText}>{order.status}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person-circle-outline" size={24} color="#3B82F6" />
          <Text style={styles.sectionTitle}>Customer</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{order.customer}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="location-outline" size={24} color="#3B82F6" />
          <Text style={styles.sectionTitle}>Delivery Address</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.address}>{order.address}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="cart-outline" size={24} color="#3B82F6" />
          <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
        </View>
        {order.items.map((item, idx) => (
          <View key={idx} style={styles.itemCard}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price.toLocaleString()}</Text>
            </View>
            <Text style={styles.itemQty}>Quantity: {item.qty}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="card-outline" size={24} color="#3B82F6" />
          <Text style={styles.sectionTitle}>Payment</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.paymentRow}>
            <Text style={styles.label}>Method</Text>
            <Text style={styles.value}>{order.paymentMethod}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.paymentRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{order.total.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={[styles.actionBtn, loading && styles.btnDisabled]} onPress={handleUpdateStatus} disabled={loading}>
        <Ionicons name="refresh" size={20} color="#fff" />
        <Text style={styles.actionBtnText}>{loading ? "Updating..." : "Update Status"}</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  headerBar: {
    backgroundColor: "#1E40AF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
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
  orderHeaderCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  orderIdSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  statusBadgeText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginTop: 4,
  },
  address: {
    fontSize: 15,
    color: "#374151",
    lineHeight: 22,
    fontWeight: "500",
  },
  itemCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#3B82F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "800",
    color: "#3B82F6",
  },
  itemQty: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#3B82F6",
  },
  actionBtn: {
    backgroundColor: "#3B82F6",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 16,
    height: 52,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
  btnDisabled: {
    opacity: 0.6,
  },
});
