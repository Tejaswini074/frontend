import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";


export default function CouponsScreen() {
    return (
        <ScrollView style={styles.container}>
            <ScreenHeader />

            <Text style={styles.title}>Coupons</Text>

            <View style={styles.card}>
                <Text style={styles.code}>SAVE10</Text>
                <Text>10% Discount</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.code}>FESTIVE20</Text>
                <Text>20% Discount</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.code}>NEWUSER50</Text>
                <Text>₹50 Off</Text>
            </View>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>+ Create Coupon</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#F4F7FC" },
    title: { fontSize: 28, fontWeight: "700", marginBottom: 20 },
    card: {
        backgroundColor: "#fff",
        padding: 18,
        borderRadius: 16,
        marginBottom: 12,
    },
    code: {
        fontSize: 18,
        fontWeight: "700",
        color: "#2563EB",
    },
    button: {
        backgroundColor: "#2563EB",
        padding: 15,
        borderRadius: 12,
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "700",
    }
});