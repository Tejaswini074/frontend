import { TouchableOpacity, Text } from "react-native";

export default function CustomButton({ title, onPress, className }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-blue-500 py-3 rounded-lg my-2 ${className}`}
    >
      <Text className="text-white text-center font-semibold">
        {title}
      </Text>
    </TouchableOpacity>
  );
}