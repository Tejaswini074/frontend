import { Text, View, TouchableOpacity, Image } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";
import { useRouter } from "expo-router";
import { loginApi } from "../../services/authApi";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await loginApi(email, password);
      await AsyncStorage.setItem("isLoggedIn", "true");
      router.replace("/(drawer)/dashboard");
    } catch {
      alert("Unable to login");
    }
  };

  return (
    <View className="flex-1 bg-slate-100 justify-center items-center px-4">
      <View className="w-full max-w-md bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1536305030013-4c6ecc5a4d8d?auto=format&fit=crop&w=160&q=80",
          }}
          className="w-28 h-28 self-center mb-5 rounded-3xl"
        />
        <Text className="text-3xl font-bold mb-2 text-center text-slate-900">Picker Admin</Text>
        <Text className="text-sm text-center text-slate-500 mb-6">Sign in to manage products, orders, and customers.</Text>

        <CustomInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <CustomInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

        <View className="mt-4">
          <CustomButton title="Login" onPress={handleLogin} />
        </View>

        <TouchableOpacity onPress={() => router.push("/(auth)/signup")} className="mt-5">
          <Text className="text-center text-blue-600 font-medium">Do not have an account? Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}