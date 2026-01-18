import { View, Text, TextInput } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";

export default function Login() {
  return (
    <View className="flex-1 bg-background px-6 justify-center">
      <Text className="text-3xl font-bold text-white mb-6">
        Welcome Back
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        className="bg-card text-white p-4 rounded-xl mb-4"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#9CA3AF"
        secureTextEntry
        className="bg-card text-white p-4 rounded-xl mb-6"
      />

      <PrimaryButton
        title="Login"
        onPress={() => router.push("/home")}
      />
    </View>
  );
}
