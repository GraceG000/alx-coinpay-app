import {
  View,
  Text,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

const { width, height } = Dimensions.get('window');

const AUTO_SLIDE_INTERVAL = 3000;

const slides = [
  {
    id: '1',
    title: 'Trusted by millions of people, part of one part',
    description: 'Your finance app made simple.',
    image: require('@/assets/images/Trust.png'),
  },
  {
    id: '2',
    title: 'Spend money abroad, and track your expense',
    description: 'Manage all your transactions in one place.',
    image: require('@/assets/images/Send_money_abroad.png'),
  },
  {
    id: '3',
    title: 'Receive Money From Anywhere in The World',
    description: 'Your data is safe with us.',
    image: require('@/assets/images/Receive_Money.png'),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 🔁 AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < slides.length - 1) {
          flatListRef.current?.scrollToIndex({
            index: prev + 1,
            animated: true,
          });
          return prev + 1;
        } else {
          clearInterval(interval);
          router.replace('/(tabs)');
          return prev;
        }
      });
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  // 🔄 Update index on manual swipe
  const onScrollEnd = (event: any) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <FlatList
  ref={flatListRef}
  data={slides}
  horizontal
  pagingEnabled
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id}

  getItemLayout={(_, index) => ({
    length: width,
    offset: width * index,
    index,
  })}

  renderItem={({ item }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  )}
  onMomentumScrollEnd={onScrollEnd}
/>


      {/* Footer */}
      <View style={styles.pagination}>
  {slides.map((_, index) => (
    <TouchableOpacity
      key={index}
      onPress={() => {
        flatListRef.current?.scrollToIndex({
          index,
          animated: true,
        });
        setCurrentIndex(index);
      }}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.dot,
          currentIndex === index && styles.activeDot,
        ]}
      />
    </TouchableOpacity>
  ))}
</View>


        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace('/(tabs)/registration')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: width * 0.7,
    height: height * 0.4,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  footer: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 50,
    height: 10,
    backgroundColor: '#555',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#0B4DFF',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    width:'80%',
    alignSelf: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
