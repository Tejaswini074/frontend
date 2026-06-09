import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Logout", "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel", },
        {
          text: "Logout", style: "destructive",
          onPress: () => { router.replace("/login"); },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} >
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="settings-outline" size={36} color="#2563EB" />
        <Text style={styles.title}>Settings</Text>
      </View>

      {/* Account */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.item} onPress={() => router.push("/settings/profile")}>
          <View style={styles.leftContent}>
            <View style={styles.itemIcon}>
              <Ionicons name="person-outline" size={20} color="#2563EB" />
            </View>

            <View>
              <Text style={styles.itemTitle}>Profile</Text>
              <Text style={styles.itemSubtitle}>
                Manage your account details
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => router.push("/settings/security")}>
          <View style={styles.leftContent}>
            <View style={styles.itemIcon}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#2563EB" />
            </View>

            <View>
              <Text style={styles.itemTitle}>Security</Text>
              <Text style={styles.itemSubtitle}>
                Update password and security
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* App */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>

        <TouchableOpacity style={styles.item} onPress={() => router.push("/settings/notification")} >
          <View style={styles.leftContent}>
            <View style={styles.itemIcon}>
              <Ionicons name="notifications-outline" size={20} color="#2563EB" />
            </View>

            <View>
              <Text style={styles.itemTitle}>Notifications</Text>
              <Text style={styles.itemSubtitle}>
                Control alerts and updates
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => router.push("/settings/language")} >
          <View style={styles.itemIcon}>
            <Ionicons name="globe-outline" size={20} color="#2563EB" />
          </View>

          <View>
            <Text style={styles.itemTitle}>Language</Text>
            <Text style={styles.itemSubtitle}>Change application language</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />

        </TouchableOpacity>
      </View>

      {/* Support */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>

        <TouchableOpacity style={styles.item} onPress={() => router.push("/settings/helpcenter")} >
          <View style={styles.leftContent}>
            <View style={styles.itemIcon}>
              <Ionicons name="help-circle-outline" size={20} color="#2563EB" />
            </View>

            <View>
              <Text style={styles.itemTitle}>Help Center</Text>
              <Text style={styles.itemSubtitle}>
                FAQs and customer support
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.item, styles.logoutItem]} onPress={handleLogout} >
          <View style={styles.leftContent}>
            <View
              style={[styles.itemIcon, { backgroundColor: "#FEE2E2" },]} >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            </View>

            <Text style={[styles.itemTitle, { color: "#EF4444" },]} >
              Logout
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    marginLeft: 10,
  },

  section: { marginBottom: 28, },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 14,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4, },
    elevation: 3,
  },

  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  itemIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  itemSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },

  logoutItem: {
    borderWidth: 1,
    borderColor: "#FECACA",
  },
});