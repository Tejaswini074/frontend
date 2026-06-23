import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AccountScreen() {
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel", },
                {
                    text: "Logout", style: "destructive",
                    onPress: async () => {
                        await AsyncStorage.removeItem("token");
                        await AsyncStorage.removeItem("isLoggedIn");
                        router.replace("/(auth)/login");
                    },
                },
            ]
        );
    };

    const MenuItem = ({ icon, title, subtitle, onPress, }: any) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={styles.leftSection}>
                <View style={styles.iconContainer}>
                    <Ionicons name={icon} size={22} color="#2563EB" />
                </View>

                <View>
                    <Text style={styles.menuTitle}>{title}</Text>
                    <Text style={styles.menuSubtitle}>{subtitle}</Text>
                </View>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </TouchableOpacity>
    );

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            {/* PROFILE CARD */}
            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={45} color="#FFFFFF" />
                </View>

                <Text style={styles.name}>
                    Admin User
                </Text>

                <Text style={styles.email}>
                    admin@picker.com
                </Text>
            </View>

            {/* ACCOUNT */}
            <Text style={styles.sectionTitle}>
                Account
            </Text>

            <MenuItem
                icon="person-outline"
                title="Profile"
                subtitle="Manage account information"
                onPress={() => router.push("/settings/profile")}
            />

            <MenuItem
                icon="shield-checkmark-outline"
                title="Security"
                subtitle="Password & authentication"
                onPress={() => router.push("/settings/security")}
            />

            {/* APP */}
            <Text style={styles.sectionTitle}>
                App Settings
            </Text>

            <MenuItem
                icon="notifications-outline"
                title="Notifications"
                subtitle="Manage alerts"
                onPress={() => router.push("/settings/notification")}
            />

            <MenuItem
                icon="globe-outline"
                title="Language"
                subtitle="Change language"
                onPress={() => router.push("/settings/language")}
            />

            {/* SUPPORT */}
            <Text style={styles.sectionTitle}>
                Support
            </Text>

            <MenuItem
                icon="help-circle-outline"
                title="Help Center"
                subtitle="FAQs and support"
                onPress={() => router.push("/settings/helpcenter")}
            />

            {/* LOGOUT */}
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}            >
                <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />

                <Text style={styles.logoutText}>
                    Logout
                </Text>
            </TouchableOpacity>

            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 18,
    },

    profileCard: {
        backgroundColor: "#2563EB",
        borderRadius: 24,
        paddingVertical: 30,
        alignItems: "center",
        marginBottom: 25,
    },

    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: "#1D4ED8",
        justifyContent: "center",
        alignItems: "center",
    },

    name: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "700",
        marginTop: 15,
    },

    email: {
        color: "#DBEAFE",
        marginTop: 4,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#0F172A",
        marginBottom: 12,
        marginTop: 10,
    },

    menuItem: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 2,
    },

    leftSection: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#DBEAFE",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    menuTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
    },

    menuSubtitle: {
        color: "#6B7280",
        marginTop: 2,
    },

    logoutButton: {
        marginTop: 20,
        backgroundColor: "#EF4444",
        borderRadius: 18,
        padding: 16,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },

    logoutText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
        marginLeft: 10,
    },
});