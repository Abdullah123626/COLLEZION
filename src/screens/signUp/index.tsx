import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';

export default function signUp(props: any) {
  const { navigation } = props;
  const [modalVisible, setModalVisible] = useState(false);

  const handleGuestLogin = () => {
    setModalVisible(true);
  };

  const confirmGuestLogin = () => {
    setModalVisible(false);
    navigation.navigate('homeScreen'); // Navigate to home or guest dashboard
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: '#333030ff' }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: wp(60) }}
      >
        <Image
          source={require('../../assets/images/onboarding2.png')}
          style={{
            width: '90%',
            height: '25%',
            alignSelf: 'center',
            marginTop: wp(8),
            resizeMode: 'contain',
          }}
        />

        <Text
          style={{
            fontSize: wp(5.5),
            fontWeight: '700',
            color: '#FFFFFF',
            marginTop: wp(10),
            alignSelf: 'center',
          }}
        >
          Create Your Account
        </Text>

        {/* Name */}
        <View style={{ marginTop: wp(10), marginLeft: wp(10) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF' }}>Name</Text>
          <TextInput
            placeholder="Enter Your Name"
            placeholderTextColor="grey"
            style={{
              width: '90%',
              height: hp(6),
              marginTop: wp(3),
              borderRadius: 12,
              borderColor: 'grey',
              borderWidth: 1,
              color: 'white',
              paddingHorizontal: wp(4),
            }}
          />
        </View>

        {/* Email */}
        <View style={{ marginTop: wp(3), marginLeft: wp(10) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF' }}>Email</Text>
          <TextInput
            placeholder="Email or Phone Number"
            placeholderTextColor="grey"
            style={{
              width: '90%',
              height: hp(6),
              marginTop: wp(3),
              borderRadius: 12,
              borderColor: 'grey',
              borderWidth: 1,
              color: 'white',
              paddingHorizontal: wp(4),
            }}
          />
        </View>

        {/* Password */}
        <View style={{ marginTop: wp(3), marginLeft: wp(10) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF' }}>Password</Text>
          <TextInput
            placeholder="Password"
            placeholderTextColor="grey"
            secureTextEntry
            style={{
              width: '90%',
              height: hp(6),
              marginTop: wp(3),
              borderRadius: 12,
              borderColor: 'grey',
              borderWidth: 1,
              color: 'white',
              paddingHorizontal: wp(4),
            }}
          />
        </View>

        {/* Confirm Password */}
        <View style={{ marginTop: wp(3), marginLeft: wp(10) }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '400', color: '#FFFFFF' }}>
            Confirm Password
          </Text>
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="grey"
            secureTextEntry
            style={{
              width: '90%',
              height: hp(6),
              marginTop: wp(3),
              borderRadius: 12,
              borderColor: 'grey',
              borderWidth: 1,
              color: 'white',
              paddingHorizontal: wp(4),
            }}
          />
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity
        onPress={()=>navigation.navigate('disTouuchabl')}
          style={{
            width: '85%',
            height: hp(5),
            alignSelf: 'center',
            justifyContent: 'center',
            marginTop: wp(5),
            backgroundColor: '#8d3838ff',
            borderRadius: 25,
          }}
        >
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '500',
              color: '#FFFFFF',
              alignSelf: 'center',
            }}
          >
            Sign Up
          </Text>
        </TouchableOpacity>

        {/* Guest Login */}
        <TouchableOpacity
          onPress={handleGuestLogin}
          style={{
            width: '85%',
            height: hp(5),
            marginTop: wp(5),
            alignSelf: 'center',
            justifyContent: 'center',
            borderRadius: 25,
            backgroundColor: '#832e2eff',
          }}
        >
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '500',
              alignSelf: 'center',
              color: '#FFFFFF',
            }}
          >
            Guest Login
          </Text>
        </TouchableOpacity>

        {/* Already have account */}
        <View style={{ flexDirection: 'row', marginTop: '5%', alignSelf: 'center' }}>
          <Text style={{ fontSize: wp(3.4), fontWeight: '500', color: '#FFFFFF' }}>
            Already have an account?
          </Text>
          <TouchableOpacity onPress={()=>navigation.navigate('forgotPassworrd')}>
            <Text style={{ fontSize: wp(4), fontWeight: '700', color: '#f80000ff' }}> Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal for Guest Login */}
      <Modal transparent={true} visible={modalVisible} animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: '90%',
              backgroundColor: '#fff',
              padding: wp(5),
              borderRadius: 20,
            }}
          >
            <Text
              style={{
                fontSize: wp(5),
                fontWeight: '700',
                marginBottom: wp(3),
                color: '#16c9d6ff',
              }}
            >
              Welcome
            </Text>
            <Text style={{ fontSize: wp(4), color: 'black', fontWeight: 'bold' }}>
              Say "hello" to longevity
            </Text>

            <Text style={{ marginTop: wp(6), fontSize: wp(4.5), color: '#000' }}>
              Guest users can earn up to 25 Ubamm credits and spend them for chatting with Ubamm AI
              Assistant. However, you can't do other transactions unless you create an account.
            </Text>

            <Text style={{ marginTop: wp(6), fontSize: wp(4.5), color: '#000' }}>
              You can create an account anytime. We'll recover your credits as long as you don't
              delete the app from your phone.
            </Text>

            <TouchableOpacity
              onPress={confirmGuestLogin}
              style={{
                width: '50%',
                height: hp(5.5),
                backgroundColor: '#00dbebff',
                alignSelf: 'center',
                justifyContent: 'center',
                marginTop: hp(4),
                borderRadius: wp(10),
              }}
            >
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '700',
                  color: '#FFFFFF',
                  alignSelf: 'center',
                }}
              >
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
