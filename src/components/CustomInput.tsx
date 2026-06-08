import { TextInput } from "react-native";

export default function CustomInput({ className = "", ...props }: any) {
  return (
    <TextInput
      {...props}
      className={`border border-gray-300 px-3 py-2 my-2 rounded-lg ${className}`}
      placeholderTextColor="#9ca3af"
    />
  );
}