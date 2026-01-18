import { View, Text } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";

export default function Onboarding() {
  return (
    <View className="flex-1 bg-background justify-center px-6">
      <Text className="text-4xl font-bold text-white mb-4">
        CoinPay
      </Text>

      <Text className="text-muted mb-10">
        Fast, secure and seamless digital payments.
      </Text>

      <PrimaryButton
        title="Get Started"
        onPress={() => router.push("/login")}
      />
    </View>
  );
}
