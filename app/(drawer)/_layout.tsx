import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import CustomDrawer from "../../src/components/CustomDrawer";

export default function DrawerLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                drawerContent={(props) => (
                    <CustomDrawer {...props} />
                )}
                screenOptions={{
                    headerStyle: { backgroundColor: "#2563EB", },
                    headerTintColor: "#FFFFFF",
                    drawerStyle: { width: 300, backgroundColor: "#FFFFFF", },
                    drawerActiveTintColor: "#2563EB",
                    drawerActiveBackgroundColor: "#DBEAFE",
                    drawerInactiveTintColor: "#64748B",
                    drawerLabelStyle: { fontSize: 16, fontWeight: "600", },
                }}
            >
                {/* Main Tabs */}

                <Drawer.Screen
                    name="(tabs)"
                    options={{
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

                {/* Analytics */}

                <Drawer.Screen
                    name="analytics"
                    options={{
                        title: "Analytics",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="bar-chart-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />
          
                <Drawer.Screen
                    name="inventory"
                    options={{
                        title: "Inventory",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="cube-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="coupons"
                    options={{
                        title: "Coupons",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="pricetag-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="reviews"
                    options={{
                        title: "Reviews",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="star-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />
                      <Drawer.Screen
                    name="reports"
                    options={{
                        title: "Reports",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="document-text-outline"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />
                {/* Hidden Screens */}

                <Drawer.Screen
                    name="settings/profile"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                    }}
                />

                <Drawer.Screen
                    name="settings/security"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                    }}
                />

                <Drawer.Screen
                    name="settings/notification"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                    }}
                />

                <Drawer.Screen
                    name="settings/language"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                    }}
                />

                <Drawer.Screen
                    name="settings/helpcenter"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                    }}
                />

                <Drawer.Screen
                    name="OrderDetails"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="CustomerDetails"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="products/add"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                        headerShown: false,
                    }}
                />

                <Drawer.Screen
                    name="products/edit"
                    options={{
                        drawerItemStyle: {
                            display: "none",
                        },
                        headerShown: false,
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}