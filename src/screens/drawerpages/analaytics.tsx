import React from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LineChart } from "react-native-chart-kit";
import ScreenHeader from "@/src/components/ScreenHeader";
const screenWidth = Dimensions.get("window").width;

export default function AnalyticsScreen() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}    >
            <ScreenHeader />
            <Text style={styles.title}>Analytics</Text>

            <View style={styles.revenueCard}>
                <View>
                    <Text style={styles.revenueLabel}>
                        Total Revenue
                    </Text>

                    <Text style={styles.revenueValue}>
                        ₹1,25,000
                    </Text>

                    <Text style={styles.revenueGrowth}>
                        +12% this month
                    </Text>
                </View>

                <Ionicons name="trending-up" size={48} color="#FFFFFF" />
            </View>

            {/* Chart */}

            <Text style={styles.sectionTitle}>
                Revenue Trend
            </Text>

            <View style={styles.chartContainer}>
                <LineChart
                    data={{
                        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                        datasets: [
                            {
                                data: [20000, 35000, 25000, 50000, 70000, 125000],
                            },
                        ],
                    }}
                    width={screenWidth - 40}
                    height={220}
                    yAxisSuffix=""
                    chartConfig={{
                        backgroundGradientFrom: "#FFFFFF",
                        backgroundGradientTo: "#FFFFFF",
                        decimalPlaces: 0,
                        
                        color: (opacity = 1) => `rgba(37,99,235,${opacity})`,

                        labelColor: (opacity = 1) => `rgba(55,65,81,${opacity})`,

                        propsForDots: { r: "5", strokeWidth: "2", stroke: "#2563EB", },
                    }}
                    bezier style={{ borderRadius: 16, }}
                />
            </View>

            {/* Stats */}

            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Ionicons name="receipt-outline" size={28} color="#2563EB" />
                    <Text style={styles.statNumber}>245</Text>
                    <Text style={styles.statLabel}>Orders</Text>
                </View>

                <View style={styles.statCard}>
                    <Ionicons name="people-outline" size={28} color="#F59E0B" />
                    <Text style={styles.statNumber}>120</Text>
                    <Text style={styles.statLabel}>Customers</Text>
                </View>
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Ionicons name="cube-outline" size={28} color="#10B981" />
                    <Text style={styles.statNumber}>80</Text>
                    <Text style={styles.statLabel}>Products</Text>
                </View>

                <View style={styles.statCard}>
                    <Ionicons name="time-outline" size={28} color="#EF4444" />
                    <Text style={styles.statNumber}>14</Text>
                    <Text style={styles.statLabel}>Pending</Text>
                </View>
            </View>

            {/* Top Products */}

            <Text style={styles.sectionTitle}>
                Top Products
            </Text>

            <View style={styles.productCard}>
                <Ionicons name="star" size={24} color="#F59E0B" />

                <View style={styles.productInfo}>
                    <Text style={styles.productTitle}>
                        iPhone 15
                    </Text>

                    <Text style={styles.productSub}>
                        120 sales
                    </Text>
                </View>
            </View>

            <View style={styles.productCard}>
                <Ionicons name="star" size={24} color="#F59E0B" />

                <View style={styles.productInfo}>
                    <Text style={styles.productTitle}>
                        Samsung Galaxy S25
                    </Text>

                    <Text style={styles.productSub}>
                        90 sales
                    </Text>
                </View>
            </View>

            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 20,
    },

    revenueCard: {
        backgroundColor: "#2563EB",
        borderRadius: 24,
        padding: 24,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    revenueLabel: {
        color: "#DBEAFE",
    },

    revenueValue: {
        color: "#FFFFFF",
        fontSize: 32,
        fontWeight: "700",
        marginTop: 5,
    },

    revenueGrowth: {
        color: "#DBEAFE",
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginTop: 25,
        marginBottom: 15,
    },

    chartContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 10,
        alignItems: "center",
    },

    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 15,
    },

    statCard: {
        width: "48%",
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 18,
        alignItems: "center",
        elevation: 2,
    },

    statNumber: {
        fontSize: 24,
        fontWeight: "700",
        marginTop: 8,
    },

    statLabel: {
        color: "#6B7280",
        marginTop: 4,
    },

    productCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
    },

    productInfo: {
        marginLeft: 15,
    },

    productTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },

    productSub: {
        color: "#6B7280",
        marginTop: 2,
    },
});