import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import ImagePicker from 'react-native-image-crop-picker';
import { useNavigation } from '@react-navigation/native';
import { hp, wp } from '../../enums/styleGuide';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignUpScreen() {
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [focusedInput, setFocusedInput] = useState('');

  const handleImagePick = async () => {
    try {
      const img = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        mediaType: 'photo',
        includeBase64: true,
      });

      if (img?.data) {
        setProfileImage(`data:${img.mime};base64,${img.data}`);
      }
    } catch (error) {
      console.log('Image pick cancelled', error);
    }
  };

  const handleSignUp = async () => {
    if (!name || !email || !password || !confirmPassword || !profileImage) {
      Alert.alert('Error', 'Please fill all fields and select a profile image');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      const response = await createAccountI({
        name,
        email,
        password,
        profileImage,
      });

      if (response.success) {
        await AsyncStorage.setItem('isSignedIn', 'true'); // ✅ Persist login state
        Alert.alert('Success', 'Account created successfully');
        navigation.replace('DrawerScreen' as never);
      } else {
        Alert.alert('Signup Failed', response.error);
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const getBorderColor = (inputName: string) => {
    return focusedInput === inputName ? '#117a03ff' : 'grey';
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#201f1fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: hp(5) }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: hp(5) }}>
          <Text style={{ fontSize: wp(14), fontWeight: '700', color: '#117a03ff' }}>C</Text>
          <Text style={{ fontSize: wp(8), fontWeight: '700', color: '#117a03ff', marginTop: wp(5), marginLeft: 4 }}>
            O L L E Z I O N E
          </Text>
        </View>

        <Text style={{ fontSize: wp(6), fontWeight: '500', color: '#FFFFFF', alignSelf: 'center', marginTop: hp(7) }}>
          Create Account
        </Text>
        <Text style={{ fontSize: wp(4), fontWeight: '400', alignSelf: 'center', marginTop: wp(6), color: 'grey' }}>
          Join us and start your artistic journey
        </Text>

        {/* Profile Image Picker */}
        <TouchableOpacity
          onPress={handleImagePick}
          style={{
            width: wp(28),
            height: wp(28),
            borderRadius: 80,
            borderWidth: 3,
            borderColor: '#117a03ff',
            backgroundColor: '#084100ff',
            alignSelf: 'center',
            marginTop: hp(5),
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
          }}
          activeOpacity={0.8}
        >
          {profileImage && (
            <Image
              source={{ uri: profileImage }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          )}
          <Image
            source={require('../../assets/icons/pencil.png')}
            style={{ position: 'absolute', width: 28, height: 28, bottom: 10, right: 7, zIndex: 1 }}
          />
        </TouchableOpacity>

        {/* Name Input */}
        <InputField
          placeholder="Full Name"
          icon={require('../../assets/icons/message.png')}
          value={name}
          onChangeText={setName}
          onFocus={() => setFocusedInput('name')}
          onBlur={() => setFocusedInput('')}
          borderColor={getBorderColor('name')}
        />

        {/* Email Input */}
        <InputField
          placeholder="Email Address"
          icon={require('../../assets/icons/message.png')}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          onFocus={() => setFocusedInput('email')}
          onBlur={() => setFocusedInput('')}
          borderColor={getBorderColor('email')}
        />

        {/* Password Input */}
        <InputField
          placeholder="Password"
          icon={require('../../assets/icons/lock.png')}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          onFocus={() => setFocusedInput('password')}
          onBlur={() => setFocusedInput('')}
          borderColor={getBorderColor('password')}
          rightIconPress={() => setShowPassword(!showPassword)}
          rightIcon={require('../../assets/icons/vectorrryr.png')}
        />

        {/* Confirm Password Input */}
        <InputField
          placeholder="Confirm Password"
          icon={require('../../assets/icons/lock.png')}
          secureTextEntry={!showConfirm}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          onFocus={() => setFocusedInput('confirm')}
          onBlur={() => setFocusedInput('')}
          borderColor={getBorderColor('confirm')}
          rightIconPress={() => setShowConfirm(!showConfirm)}
          rightIcon={require('../../assets/icons/vectorrryr.png')}
        />

        {/* Sign Up Button */}
        <TouchableOpacity
          style={{
            width: '85%',
            height: '6%',
            borderRadius: 30,
            backgroundColor: '#0c5a02ff',
            alignSelf: 'center',
            justifyContent: 'center',
            marginTop: wp(10),
          }}
          onPress={handleSignUp}
        >
          <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF', alignSelf: 'center' }}>
            SignUp
          </Text>
        </TouchableOpacity>

        {/* Navigation to Login */}
        <View style={{ alignSelf: 'center', flexDirection: 'row', marginTop: wp(5), gap: wp(2) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF' }}>
            Already have an Account?
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('loginScreen')}>
            <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#0c5a02ff' }}>SignIn</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ✅ Custom Reusable Input Field
const InputField = ({
  placeholder,
  icon,
  value,
  onChangeText,
  keyboardType,
  secureTextEntry,
  onFocus,
  onBlur,
  borderColor,
  rightIcon,
  rightIconPress,
}: any) => {
  return (
    <View
      style={{
        width: '85%',
        height: hp(6.5),
        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        borderColor,
        borderWidth: 1,
        marginTop: hp(2),
      }}
    >
      <View style={{ flexDirection: 'row', marginLeft: wp(4), marginRight: wp(4), gap: wp(3), alignItems: 'center' }}>
        <Image source={icon} style={{ width: 20, height: 20, tintColor: 'grey' }} />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#777777ff"
          style={{ color: '#117a03ff', flex: 1 }}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {rightIcon && (
          <TouchableOpacity onPress={rightIconPress}>
            <Image source={rightIcon} style={{ width: 16, height: 16, tintColor: '#a8a6a6ff' }} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// ✅ API Function
export const createAccountI = async (data: {
  name: string;
  email: string;
  password: string;
  profileImage: string;
}) => {
  try {
    const res = await axios.post('https://collezione-backend.vercel.app/api/create-user', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    console.log('Signup API Success:', res.data);
    return { success: true };
  } catch (error: any) {
    console.log('Signup API Error:', error?.response?.data || error.message);
    return {
      success: false,
      error: error?.response?.data?.message || 'Signup failed',
    };
  }
};

