import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../../components/ScreenHeader";

export default function ReportsScreen() {
    return (
        <ScrollView style={styles.container}>
            <ScreenHeader />
            <Text style={styles.title}>Reports</Text>

            {/* Revenue Summary */}
            <View style={styles.card}>
                <View style={styles.row}>
                    <Ionicons name="cash-outline" size={28} color="#10B981" />
                    <Text style={styles.cardTitle}>Revenue Summary</Text>
                </View>

                <Text style={styles.amount}>₹1,25,450</Text>
                <Text style={styles.subText}>Total revenue this month</Text>
            </View>

            {/* Orders Report */}
            <View style={styles.card}>
                <View style={styles.row}>
                    <Ionicons name="receipt-outline" size={28} color="#2563EB" />
                    <Text style={styles.cardTitle}>Orders Report</Text>
                </View>

                <View style={styles.statsRow}>
                    <View>
                        <Text style={styles.statValue}>245</Text>
                        <Text style={styles.statLabel}>Total Orders</Text>
                    </View>

                    <View>
                        <Text style={styles.statValue}>28</Text>
                        <Text style={styles.statLabel}>Pending</Text>
                    </View>
                </View>
            </View>

            {/* Customer Report */}
            <View style={styles.card}>
                <View style={styles.row}>
                    <Ionicons name="people-outline" size={28} color="#F59E0B" />
                    <Text style={styles.cardTitle}>Customer Report</Text>
                </View>

                <Text style={styles.statValue}>1,240</Text>
                <Text style={styles.statLabel}>Registered Customers</Text>
            </View>

            {/* Product Report */}
            <View style={styles.card}>
                <View style={styles.row}>
                    <Ionicons name="cube-outline" size={28} color="#8B5CF6" />
                    <Text style={styles.cardTitle}>Inventory Report</Text>
                </View>

                <Text style={styles.statValue}>320</Text>
                <Text style={styles.statLabel}>Products Available</Text>

                <Text style={[styles.statLabel, { marginTop: 10 }]}>
                    Low Stock Items: 12
                </Text>
            </View>

            {/* Export Buttons */}
            <Text style={styles.sectionTitle}>Export Reports</Text>

            <TouchableOpacity style={styles.exportButton}>
                <Ionicons name="document-text-outline" size={22} color="#fff" />
                <Text style={styles.exportText}>Export PDF Report</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.exportButton, { backgroundColor: "#10B981" }]}
            >
                <Ionicons name="download-outline" size={22} color="#fff" />
                <Text style={styles.exportText}>Export Excel Report</Text>
            </TouchableOpacity>

            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F7FC",
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 20,
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 18,
        marginBottom: 16,
        elevation: 3,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },

    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginLeft: 10,
        color: "#111827",
    },

    amount: {
        fontSize: 30,
        fontWeight: "700",
        color: "#10B981",
    },

    subText: {
        color: "#6B7280",
        marginTop: 5,
    },

    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    statValue: {
        fontSize: 24,
        fontWeight: "700",
        color: "#111827",
    },

    statLabel: {
        color: "#6B7280",
        marginTop: 4,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginVertical: 16,
        color: "#111827",
    },

    exportButton: {
        backgroundColor: "#2563EB",
        borderRadius: 14,
        padding: 15,
        marginBottom: 12,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },

    exportText: {
        color: "#FFFFFF",
        fontWeight: "700",
        marginLeft: 10,
    },
});