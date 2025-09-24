import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

export default function SplashScreen({ navigation }: any) {
  const fadeAnim = useRef(new Animated.Value(0)).current;   // fade
  const scaleAnim = useRef(new Animated.Value(0.35)).current; // zoom
  const rotateAnim = useRef(new Animated.Value(0)).current; // rotate

  useEffect(() => {
    // Run fade + zoom + rotate together
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 3500,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1, // animate from 0 to 1
        duration: 2000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    const checkLoginStatus = async () => {
      try {
        const isSignedIn = await AsyncStorage.getItem('isSignedIn');
        if (isSignedIn === 'true') {
          // ✅ If user already logged in → go to DrawerScreen
          navigation.reset({
            index: 0,
            routes: [{ name: 'DrawerScreen' }],
          });
        } else {
          // 🚀 If not logged in → go to onboarding
          navigation.replace('onBoarding');
        }
      } catch (error) {
        console.log('Error checking login status:', error);
        navigation.replace('onBoarding');
      }
    };

    const timer = setTimeout(checkLoginStatus, 2600);

    return () => clearTimeout(timer);
  }, []);

  // Interpolate rotation value
  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'], // starts spinning and ends straight
  });

  return (
    <LinearGradient
      colors={['#808080', '#000']} // Grey → Black
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Animated.Text
        style={{
          fontSize: wp(9),
          fontWeight: '700',
          color: '#00ff37ff',
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },   // zoom
            { rotate: spin },       // spin into place
          ],
        }}
      >
        C O L L E Z I O N E
      </Animated.Text>
    </LinearGradient>
  );
}
