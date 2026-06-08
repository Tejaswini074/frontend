import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="person-outline" size={20} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.itemTitle}>Profile</Text>
            <Text style={styles.itemSubtitle}>Manage your account details</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.itemTitle}>Security</Text>
            <Text style={styles.itemSubtitle}>Update password and MFA</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App</Text>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="notifications-outline" size={20} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.itemTitle}>Notifications</Text>
            <Text style={styles.itemSubtitle}>Control alerts and updates</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="globe-outline" size={20} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.itemTitle}>Language</Text>
            <Text style={styles.itemSubtitle}>Set your preferred language</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="help-circle-outline" size={20} color="#2563EB" />
          </View>
          <View>
            <Text style={styles.itemTitle}>Help Center</Text>
            <Text style={styles.itemSubtitle}>Find answers and support</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item}>
          <View style={styles.itemIcon}>
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          </View>
          <View>
            <Text style={[styles.itemTitle, { color: "#EF4444" }]}>Sign Out</Text>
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
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111827",
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
    color: "#374151",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 2,
  },
  itemIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  itemSubtitle: {
    color: "#6B7280",
    marginTop: 2,
  },
});