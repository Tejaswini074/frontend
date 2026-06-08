import { Text, View, TouchableOpacity, Image } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";
import { useRouter } from "expo-router";
import {loginApi} from "../../services/authApi";


export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await loginApi(email, password);
      router.replace("/(drawer)/dashboard");
    } catch (e) {
      alert("Login failed");
    }
  };

  return (
    <View className="flex-1 bg-gray-100 justify-center items-center">

      <View className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg border border-gray-200">

        <Image
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKtjQd2MHzUkPgp9pyDStugTfYp4Ne43QGAg&s"
          }}
          className="w-28 h-28 self-center mb-5 rounded-full"
        />

        <Text className="text-2xl font-bold mb-5 text-center">
          Welcome Back
        </Text>

        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <CustomInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View className="mt-3">
          <CustomButton title="Login" className="mt-4" onPress={handleLogin} />
        </View>

        <TouchableOpacity
          onPress={() => router.push('/(auth)/signup')}
          className="mt-4"
        >
          <Text className="text-center text-blue-500 font-medium">
            Don't have an account? Signup
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}