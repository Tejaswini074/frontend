import { Text, View, TouchableOpacity, Image } from "react-native";
import CustomInput from "../../components/CustomInput";
import { useState } from "react";
import { useRouter } from "expo-router";
import CustomButton from "../../components/CustomButton";
import { signupApi } from "../../services/authApi";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await signupApi(email, password);
      alert("Account created successfully. Please log in.");
      router.replace("/(auth)/login");
    } catch {
      alert("Unable to create account. Please try again.");
    }
  };

  return (
    <View className="flex-1 bg-slate-100 justify-center items-center px-4">
      <View className="w-full max-w-md bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=160&q=80",
          }}
          className="w-28 h-28 self-center mb-5 rounded-3xl"
        />

        <Text className="text-3xl font-bold mb-2 text-center text-slate-900">Create your account</Text>
        <Text className="text-sm text-center text-slate-500 mb-6">Start managing your products, orders, and customers.</Text>

        <CustomInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <CustomInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

        <View className="mt-4">
          <CustomButton title="Sign Up" onPress={handleSignup} />
        </View>

        <TouchableOpacity onPress={() => router.replace("/(auth)/login")} className="mt-5">
          <Text className="text-center text-blue-600 font-medium">Already have an account? Log in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );


   
}