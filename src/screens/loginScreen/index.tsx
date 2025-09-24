import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export default function LoginScreen() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const getRememberedCredentials = async () => {
      const savedEmail = await AsyncStorage.getItem('rememberedEmail');
      const savedPassword = await AsyncStorage.getItem('rememberedPassword');
      if (savedEmail && savedPassword) {
        setEmail(savedEmail);
        setPassword(savedPassword);
        setRememberMe(true);
      }
    };
    getRememberedCredentials();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        'https://collezione-backend.vercel.app/api/login',
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
        
      );

      console.log('Login Response:', res.data);

      if (res.data.code === 'SUCCESS') {
        // save token
        await AsyncStorage.setItem('token', res.data?.token);
        await AsyncStorage.setItem('isSignedIn','true');
                                                      
         if (rememberMe) {
          await AsyncStorage.setItem('rememberedEmail', email);
          await AsyncStorage.setItem('rememberedPassword', password);
        } else {
          await AsyncStorage.removeItem('rememberedEmail');
          await AsyncStorage.removeItem('rememberedPassword');
        }

        // 🚀 Navigate directly without showing modal/alert
        navigation.reset({
          index: 0,
          routes: [{ name: 'DrawerScreen' }],
        });
      } else {
        Alert.alert('Login Failed', res.data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.log('Login Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#333030ff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: hp(5) }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: hp(10) }}>
          <Text style={{ fontSize: wp(14), fontWeight: '700', color: '#117a03ff' }}>C</Text>
          <Text style={{ fontSize: wp(8.5), fontWeight: '700', color: '#117a03ff', marginTop: wp(4.5) }}>
            OLLEZIONE
          </Text>
        </View>

        {/* Title */}
        <Text
          style={{
            fontSize: wp(6.5),
            fontWeight: '700',
            color: '#FFFFFF',
            alignSelf: 'center',
            marginTop: hp(11),
          }}
        >
          Welcome Back
        </Text>
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '400',
            alignSelf: 'center',
            marginTop: wp(6),
            color: 'grey',
          }}
        >
          Sign in to continue your artistic journey
        </Text>

        {/* Email Input */}
        <View
          style={{
            width: '85%',
            height: hp(6.5),
            alignSelf: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            borderColor: isEmailFocused ? '#117a03ff' : 'grey',
            borderWidth: 1,
            marginTop: hp(5),
          }}
        >
          <View style={{ flexDirection: 'row', marginLeft: wp(3), gap: wp(2.5) }}>
            <Image
              source={require('../../assets/icons/message.png')}
              style={{ width: 23, height: 23, tintColor: 'grey', marginTop: wp(2) }}
            />
            <TextInput
              placeholder="Email Address"
              placeholderTextColor={'#777777ff'}
              style={{ color: '#117a03ff', flex: 1 }}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              onFocus={() => setIsEmailFocused(true)}
              onBlur={() => setIsEmailFocused(false)}
            />
          </View>
        </View>

        {/* Password Input */}
        <View
          style={{
            width: '85%',
            height: hp(6.5),
            alignSelf: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            borderColor: isPasswordFocused ? '#117a03ff' : 'grey',
            borderWidth: 1,
            marginTop: hp(2),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: wp(3) }}>
            <Image
              source={require('../../assets/icons/lock.png')}
              style={{ width: 20, height: 20, tintColor: 'grey', marginRight: wp(2) }}
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor={'#818181ff'}
              style={{ color: '#117a03ff', flex: 1, paddingVertical: 0 }}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Image
                source={require('../../assets/icons/vectorrryr.png')}
                style={{ width: 22, height: 18, marginLeft: wp(2), resizeMode: 'contain', tintColor: '#ece8e898' }}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Remember Me & Forgot Password */}
        <View
          style={{
            width: wp(90),
            alignSelf: 'center',
            marginTop: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-around',
            gap: hp(6),
          }}
        >
          <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={{ flexDirection: 'row', gap: 8 }}>
            <View
              style={{
                width: 12,
                height: 12,
                borderWidth: 1.8,
                borderColor: '#117a03ff',
                marginTop: wp(1),
                backgroundColor: rememberMe ? '#117a03ff' : 'transparent',
              }}
            />
            <Text style={{ fontSize: wp(3.4), fontWeight: '500', color: '#117a03ff' }}>Remember Password</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('forgotPassword')}>
            <Text style={{ fontSize: wp(3.4), fontWeight: '500', color: '#117a03ff' }}>Forgot Password</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          style={{
            width: '85%',
            height: '6%',
            alignSelf: 'center',
            justifyContent: 'center',
            marginTop: hp(8),
            borderRadius: 30,
            backgroundColor: '#1d6813ff',
            flexDirection: 'row',
            alignItems: 'center',
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={{ fontSize: wp(4.5), fontWeight: '700', color: '#FFFFFF' }}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Signup Prompt */}
        <View style={{ flexDirection: 'row', alignSelf: 'center', gap: wp(1.5), marginTop: wp(1.5) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF', marginTop: wp(0.5) }}>
            Not have an Account?
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('signUpScreen')}>
            <Text style={{ fontSize: wp(4.2), fontWeight: '700', color: '#117a03ff' }}>SignUp</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
