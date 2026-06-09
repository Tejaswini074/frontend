import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

export default function DrawerLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#2563EB",
                    },
                    headerTintColor: "#FFFFFF",
                    drawerStyle: {
                        width: 300,
                        backgroundColor: "#FFFFFF",
                    },
                    drawerActiveTintColor: "#2563EB",
                    drawerActiveBackgroundColor: "#DBEAFE",
                    drawerInactiveTintColor: "#64748B",
                    drawerLabelStyle: {
                        fontSize: 16,
                        fontWeight: "600",
                        marginLeft: -10,
                    },
                }}
            >
                {/* Main App (Tabs) */}
                <Drawer.Screen
                    name="(tabs)"
                    options={{
                        title: "Home",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="grid-outline" size={size} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="settings/profile"
                    options={{
                        title: "Profile",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="person-outline" size={size} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="settings/security"
                    options={{
                        title: "Security",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="shield-checkmark-outline" size={size} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="settings/notification"
                    options={{
                        title: "Notifications",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="notifications-outline" size={size} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="settings/language"
                    options={{
                        title: "Language",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="globe-outline" size={size} color={color} />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="settings/helpcenter"
                    options={{
                        title: "Help Center",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name="help-circle-outline" size={size} color={color} />
                        ),
                    }}
                />

                {/* Hidden Screens */}

                <Drawer.Screen
                    name="OrderDetails"
                    options={{
                        drawerItemStyle: { display: "none" },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="CustomerDetails"
                    options={{
                        drawerItemStyle: { display: "none" },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="products/add"
                    options={{
                        drawerItemStyle: { display: "none" },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="products/edit"
                    options={{ drawerItemStyle: { display: "none" },   headerShown: false,}}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}