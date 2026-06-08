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
                <Drawer.Screen name="dashboard/index" options={{
                    title: "Dashboard",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="grid-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
                />

                <Drawer.Screen name="addproduct" options={{
                    title: "Add Product",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="add-circle-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}