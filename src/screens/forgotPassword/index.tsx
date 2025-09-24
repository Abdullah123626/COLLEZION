import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
// import { forgotPassword } from '../../Apis/Apis'; // Corrected path for forgotPassword
import { forgotPassword } from '../../Apis/Apis';
import { useNavigation } from '@react-navigation/native';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleReset = async () => {
    if (!email.trim()) {
      return Alert.alert('Error', 'Please enter your email address.');
    }

    setLoading(true);
    const res = await forgotPassword(email.trim());

    setLoading(false);
    if (res.success) {
      Alert.alert(
        'Success',
        res.data?.message || 'A password reset email has been sent.'
      );
      navigation.goBack(); // or navigate to login screen
    } else {
      Alert.alert('Error', res.error);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#333030ff' }}>
      <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: hp(10),gap:wp(1) }}>
        <Text style={{ fontSize: wp(14), fontWeight: '700', color: '#117a03ff' }}>C</Text>
        <Text style={{
          fontSize: wp(8), fontWeight: '700', color: '#117a03ff',
          marginTop: wp(5.2)
        }}>O L L E Z I O N E</Text>
      </View>

      <Text style={{
        fontSize: wp(6.5), fontWeight: '700', color: '#FFFFFF',
        alignSelf: 'center', marginTop: hp(11)
      }}>Forgot Password</Text>
      <Text style={{
        fontSize: wp(4), fontWeight: '500', alignSelf: 'center',
        marginTop: wp(5), color: 'grey'
      }}>
        Enter your email to reset your password
      </Text>

      <View style={{
        width: '85%', height: hp(6.5), alignSelf: 'center',
        justifyContent: 'center', borderRadius: 8,
        borderColor: 'grey', borderWidth: 1, marginTop: hp(5)
      }}>
        <View style={{ flexDirection: 'row', marginLeft: wp(3), gap: wp(2.5) }}>
          <Image
            source={require('../../assets/icons/message.png')}
            style={{ width: 23, height: 23, tintColor: 'grey', marginTop: wp(2) }}
          />
          <TextInput
            placeholder="Email Address"
            placeholderTextColor="#777777ff"
            style={{ color: '#117a03ff', flex: 1 }}
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>
      </View>

      <TouchableOpacity
        onPress={handleReset}
        style={{
          width: "85%", height: "6%", borderRadius: 40,
          alignSelf: "center", justifyContent: "center",
          backgroundColor: '#117a03ff', marginTop: hp(7)
        }}
      >
        <Text style={{
          fontSize: wp(4.5), fontWeight: "500",
          alignSelf: "center", color: "#FFFFFF"
        }}>
          {loading ? 'Processing...' : 'Reset Password'}
        </Text>
      </TouchableOpacity>

      <View style={{
        alignSelf: "center", marginTop: hp(1.5),
        flexDirection: "row", gap: wp(1)
      }}>
        <Text style={{
          fontSize: wp(4), fontWeight: "400",
          color: '#777777ff', marginTop: wp(0.8)
        }}>Remember your password?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("homeScreen")}>
          <Text style={{ fontSize: wp(4.8), fontWeight: "600", color: '#117a03ff' }}>
            Sign in
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
