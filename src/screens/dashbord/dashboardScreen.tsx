import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { RefreshControl, Alert, } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../services/api";
import { useDashboard } from "../../hooks/useDashboard";


type DashboardStats = {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalRevenue: number;
  pendingOrders: number;
};

export default function Dashboard() {
  const router = useRouter();

  const {
    data,
    loading,
    reload,
  } = useDashboard();
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });

  const loadStats = async () => {
    try {
      const response = await api.get("/stats");
      setStats(response.data);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Unable to load dashboard.");
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/(auth)/login");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}> Welcome back, </Text>

          <Text style={styles.username}> Admin  </Text>
        </View>

        <TouchableOpacity style={styles.profileBtn} onPress={handleLogout}        >
          <Ionicons name="log-out-outline" size={30} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* SALES CARD */}
      <View style={styles.revenueCard}>
        <View>
          <Text style={styles.revenueTitle}>
            Total Revenue
          </Text>

          <Text style={styles.revenueAmount}>
            ₹{data.totalRevenue.toLocaleString()}
          </Text>

          <Text style={styles.revenueGrowth}>
            Live Business Data
          </Text>
        </View>

        <Ionicons name="trending-up-outline" size={45} color="#fff" />
      </View>

      {/* OVERVIEW */}
      <Text style={styles.sectionTitle}> Overview </Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons name="receipt-outline" size={30} color="#2563EB" />

          <Text style={styles.statNumber}>
            {data.totalOrders}
          </Text>

          <Text style={styles.statLabel}>
            Orders
          </Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="cube-outline" size={30} color="#10B981" />

          <Text style={styles.statNumber}>
            {data.totalProducts}
          </Text>

          <Text style={styles.statLabel}>
            Products
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons name="people-outline" size={30} color="#F59E0B" />

          <Text style={styles.statNumber}>
            {data.totalCustomers}
          </Text>

          <Text style={styles.statLabel}>
            Customers
          </Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="time-outline" size={30} color="#EF4444" />

          <Text style={styles.statNumber}>
            {data.pendingOrders}
          </Text>

          <Text style={styles.statLabel}>
            Pending
          </Text>
        </View>
      </View>

      {/* QUICK ACTIONS */}
      <Text style={styles.sectionTitle}>
        Quick Actions
      </Text>

      <Text style={styles.sectionTitle}>
        Recent Orders
      </Text>

      {data?.recentOrders?.map((item: any) => (
        <View
          key={item.id}
          style={styles.orderCard}
        >
          <View>
            <Text style={styles.orderId}>
              {item.orderId}
            </Text>

            <Text>
              {item.customer}
            </Text>
          </View>

          <View>
            <Text style={styles.orderAmount}>
              ₹{item.total}
            </Text>

            <Text>
              {item.status}
            </Text>
          </View>
        </View>
      ))}

      <Text style={styles.sectionTitle}>
  Low Stock Products
</Text>

{data?.lowStockProducts?.map((item:any) => (
  <View
    key={item.id}
    style={styles.stockCard}
  >
    <Text style={styles.stockName}>
      {item.name}
    </Text>

    <Text style={styles.stockQty}>
      {item.stock} left
    </Text>
  </View>
))}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/(drawer)/(tabs)/ProductList")}        >
          <Ionicons name="cube-outline" size={34} color="#2563EB" />
          <Text style={styles.actionText}>
            Products
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/(drawer)/products/add")}        >
          <Ionicons name="add-circle-outline" size={34} color="#10B981" />
          <Text style={styles.actionText}>
            Add Product
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/(drawer)/(tabs)/OrdersList")}        >
          <Ionicons name="receipt-outline" size={34} color="#F59E0B" />
          <Text style={styles.actionText}>
            Orders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/(drawer)/(tabs)/customer")}        >
          <Ionicons name="people-outline" size={34} color="#EF4444" />
          <Text style={styles.actionText}>
            Customers
          </Text>
        </TouchableOpacity>
      </View>

      {/* RECENT ACTIVITY */}
      <Text style={styles.sectionTitle}>
        Recent Activity
      </Text>

      <View style={styles.activityCard}>
        <Ionicons name="receipt-outline" size={24} color="#2563EB" />
        <View style={styles.activityText}>
          <Text style={styles.activityTitle}>
            New Order Received
          </Text>

          <Text style={styles.activitySub}>
            Order placed successfully
          </Text>
        </View>
      </View>

      <View style={styles.activityCard}>
        <Ionicons name="cube-outline" size={24} color="#10B981" />
        <View style={styles.activityText}>
          <Text style={styles.activityTitle}>
            Product Added
          </Text>

          <Text style={styles.activitySub}>
            Inventory updated
          </Text>
        </View>
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    padding: 18,
  },
  header: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 14,
    color: "#6B7280",
  },
  username: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },
  profileBtn: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 5,
    elevation: 3,
  },
  revenueCard: {
    marginTop: 20,
    backgroundColor: "#2563EB",
    borderRadius: 24,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  revenueTitle: {
    color: "#DBEAFE",
    fontSize: 15,
  },
  revenueAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
    marginTop: 5,
  },
  revenueGrowth: {
    color: "#DBEAFE",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginTop: 25,
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 10,
    color: "#111827",
  },
  statLabel: {
    color: "#6B7280",
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    marginBottom: 15,
    elevation: 2,
  },
  actionText: {
    marginTop: 10,
    fontWeight: "600",
    color: "#111827",
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  activityText: {
    marginLeft: 15,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  activitySub: {
    color: "#6B7280",
    marginTop: 3,
  },

  growthContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  growthText: {
    color: "#FFF",
    marginLeft: 5,
  },


  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },orderCard: {
  backgroundColor:"#FFF",
  padding:16,
  borderRadius:16,
  marginBottom:10,
  flexDirection:"row",
  justifyContent:"space-between",
},

orderId:{
  fontWeight:"700",
},

orderAmount:{
  fontWeight:"700",
  color:"#2563EB",
},

stockCard:{
  backgroundColor:"#FFF7ED",
  padding:16,
  borderRadius:16,
  marginBottom:10,
  flexDirection:"row",
  justifyContent:"space-between",
},

stockName:{
  fontWeight:"600",
},

stockQty:{
  color:"#EF4444",
  fontWeight:"700",
},


});