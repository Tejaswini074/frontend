import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

export default function DrawerLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer screenOptions={{
                headerStyle: { backgroundColor: "#2563eb", },
                headerTintColor: "#fff",
                drawerActiveTintColor: "#2563eb",
            }}
            >
                <Drawer.Screen name="dashboard" options={{
                    title: "Dashboard",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="speedometer-outline" size={size} color={color} />
                    ),
                }}
                />

                <Drawer.Screen name="products" options={{
                    title: "Products",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="cube-outline" size={size} color={color} />
                    ),
                }}
                />

                <Drawer.Screen name="products/add" options={{
                    title: "Add Product",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="add-circle-outline" size={size} color={color} />
                    ),
                }}
                />

                <Drawer.Screen name="orders" options={{
                    title: "Orders",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="receipt-outline" size={size} color={color} />
                    ),
                }}
                />

                <Drawer.Screen name="customers" options={{
                    title: "Customers",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="people-outline" size={size} color={color} />
                    ),
                }}
                />

                <Drawer.Screen name="settings" options={{
                    title: "Settings",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="settings-outline" size={size} color={color} />
                    ),
                }}
                />

            </Drawer>
        </GestureHandlerRootView>
    );
}