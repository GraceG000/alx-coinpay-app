import { Image, ImageBackground } from 'expo-image';
import { StyleSheet, View, Button } from 'react-native';
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <ImageBackground
      source={require('@/assets/images/Dotted_map.png')}
      style={styles.container}
      contentFit="cover"
    >
      <View style={styles.overlay}>
        <Image
          source={require('@/assets/images/Logo.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </View>

      <View className="p-5">
      <Button title="Onboarding" onPress={() => router.push("/(tabs)/onboarding")} />
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B4DFF', // CoinPay blue
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 160,
    height: 160,
  },
});
