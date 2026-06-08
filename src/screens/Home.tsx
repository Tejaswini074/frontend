import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomePage() {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/(auth)/login");
  };

  return (
    <View className="flex-1 bg-gray-100 p-4">

      {/* HEADER */}
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-2xl font-bold">Dashboard</Text>

        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          <Text className="text-white font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>

      {/* QUICK ACTIONS */}
      <Text className="text-lg font-semibold mb-3">Quick Actions</Text>

      <View className="flex flex-row  justify-between bg-white p-4 rounded-xl">

        <TouchableOpacity className="w-[30%] bg-gray-500 p-4 rounded-lg mb-4">
          <Text className="text-white text-center font-semibold">
            Add Product
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-[30%] bg-gray-500 p-4 rounded-lg mb-4">
          <Text className="text-white text-center font-semibold">
            View Orders
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}