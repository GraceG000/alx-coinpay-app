import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <Text className="text-muted">Total Balance</Text>
      <Text className="text-4xl font-bold text-white mb-8">
        $12,450.00
      </Text>

      <TouchableOpacity
        className="bg-primary py-4 rounded-xl mb-6"
        onPress={() => router.push("/wallet")}
      >
        <Text className="text-white text-center font-semibold">
          View Wallet
        </Text>
      </TouchableOpacity>

      <View className="bg-card p-4 rounded-xl">
        <Text className="text-white font-semibold mb-2">
          Recent Transactions
        </Text>
        <Text className="text-muted">
          No transactions yet
        </Text>
      </View>
    </View>
  );
}
