import { DrawerContentScrollView, DrawerItemList, } from "@react-navigation/drawer";
import { View, Text, StyleSheet, TouchableOpacity, } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CustomDrawer(props: any) {
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="#2563EB" />
          </View>
          <Text style={styles.name}>Admin </Text>
          <Text style={styles.email}> admin@picker.com  </Text>
        </View>

        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <TouchableOpacity style={styles.logout}>
        <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        <Text style={styles.logoutText}> Logout </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
  },

  email: {
    color: "#6B7280",
    marginTop: 4,
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  logoutText: {
    marginLeft: 10,
    color: "#EF4444",
    fontWeight: "600",
  },
});