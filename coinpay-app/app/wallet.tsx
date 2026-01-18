import { View, Text } from "react-native";

export default function Wallet() {
  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <Text className="text-3xl font-bold text-white mb-6">
        Wallet
      </Text>

      <View className="bg-card p-6 rounded-xl">
        <Text className="text-muted mb-2">
          Bitcoin Balance
        </Text>
        <Text className="text-white text-2xl font-bold">
          0.024 BTC
        </Text>
      </View>
    </View>
  );
}
