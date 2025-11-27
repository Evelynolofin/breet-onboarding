import {Image} from 'expo-image';
import React, { useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  StatusBar, 
  TouchableOpacity, 
  ImageBackground,
  Animated,
  ScrollView
} from 'react-native';

const { width } = Dimensions.get('window');

const data = [
  { image: require('@/assets/images/onboarding1.png'),
    desc: "Welcome to Breet!!",
    text: "Your journey to seamless crypto trading begins here."
  },
  { image: require('@/assets/images/onboarding2.png'),
    desc: "Sell & Swap your Crypto",
    text: "Seamless transactions, settlement in minutes, top-notch security, and enticing rates-it's your crypto, your way."
  },
  { image: require('@/assets/images/onboarding3.png'),
    desc: "Stay ahead with real-time Crypto prices",
    text: "Never miss a profit mark again! Seize the opportunities in crypto rate fluctuations and maximise your earning with Breet."
  },
  { image: require('@/assets/images/onboarding4.png'),
    desc: "Accept crypto payments with ease",
    text: "Receive payments in crypto with our advanced invoicing system, ensuring instant conversion to Naira or Cedis."
  },
  { image: require('@/assets/images/onboarding5.png'),
    desc: "Automatic payment settlements",
    text: "Experience hassle-free transactions with Breet's automated payouts. Your funds are settled into your preferred bank in minutes."
  },
];

export default function HomeScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView | null>(null);
  const currentIndexRef = useRef(0);
  const router = useRouter();


  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = currentIndexRef.current + 1;
      if (nextIndex >= data.length) nextIndex = 0;
      currentIndexRef.current = nextIndex;

      if (scrollViewRef.current) {
        scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      }
      Animated.timing(scrollX, {
        toValue: nextIndex * width,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <ImageBackground
      source={require('@/assets/images/onboardingBg.png')}
      style={styles.background}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <View style={styles.container}>
        <Animated.ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          style={styles.carousel}
        >
          {data.map((item, index) => (
            <View style={styles.imageWrapper} key={index}>
              <Image
                source={item.image}
                style={styles.topImage}
                contentFit="contain"
              />
              <View style={styles.textContainer}>
                <Text style={styles.descText}>
                {item.desc}
              </Text>
              <Text style={styles.newText}>
                {item.text}
              </Text>
              </View>
            </View>
          ))}
        </Animated.ScrollView>
      </View>

      <TouchableOpacity style={styles.startButton}
        onPress={() => router.navigate("/(tabs)/country")}
      >
        <Text style={styles.startText}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.navigate("/(tabs)/login")}>
        <Text style={styles.loginText}>
          I already have an account <Text style={styles.arrow}>››</Text>
        </Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 40,
  },
  carousel: {
    flexGrow: 0, 
  },
  imageWrapper: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  topImage: {
    width: '100%',
    height: 350, 
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 30,
    paddingHorizontal: 10,
  },
  descText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0A1F44',
    textAlign: "center"
  },
  newText: {
    textAlign: 'center',
    color: '#6C757D',
    fontSize: 15,
    marginTop: 10,
    lineHeight: 24,
  },
  startButton: {
    backgroundColor: '#052B4F',
    paddingVertical: 15,
    paddingHorizontal: 90,
    borderRadius: 40,
    marginTop: 40,
    marginHorizontal: 20,
  },
  startText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  loginText: {
    color: '#0A1F44',
    marginTop: 20,
    fontWeight: '500',
    textAlign: 'center',
    paddingBottom: 30,
    marginBottom: 20,
  },
  arrow: {
    fontSize: 18,
  },
});
