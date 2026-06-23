import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import {
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { DrawerContentComponentProps } from "@react-navigation/drawer";

export default function CustomDrawer(
  props: DrawerContentComponentProps
) {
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

  const navigate = (path: any) => {
    router.push(path);
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView showsVerticalScrollIndicator={false}      >
        {/* HEADER */}

        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="#FFFFFF" />
          </View>

          <Text style={styles.name}>
            Admin User
          </Text>

          <Text style={styles.email}>
            admin@picker.com
          </Text>
        </View>

        {/* MENU */}

        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/(drawer)/(tabs)/dashboard")}   >
            <Ionicons name="home-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/analytics")}   >
            <Ionicons name="bar-chart-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Analytics
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/inventory")}   >
            <Ionicons name="document-text-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Inventory
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/coupons")}   >
            <Ionicons name="document-text-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Coupons
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/reports")}   >
            <Ionicons name="document-text-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Reports
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigate("/reviews")}   >
            <Ionicons name="document-text-outline" size={22} color="#2563EB" />

            <Text style={styles.menuText}>
              Reviews
            </Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      {/* LOGOUT */}

      <TouchableOpacity style={styles.logout}
        onPress={handleLogout} >
        <Ionicons name="log-out-outline" size={22} color="#EF4444" />

        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    backgroundColor: "#2563EB",
    paddingVertical: 35,
    alignItems: "center",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1D4ED8",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 12,
  },

  email: {
    color: "#DBEAFE",
    marginTop: 5,
    fontSize: 13,
  },

  menu: {
    paddingHorizontal: 15,
    paddingTop: 25,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 8,
    borderRadius: 12,
  },

  menuText: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  logoutText: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "700",
    color: "#EF4444",
  },
});