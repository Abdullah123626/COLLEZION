import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { TextInput } from 'react-native-gesture-handler';
export default function login2(props:any) {
    const {navigation} =props
  return (
    <View style={{ flex: 1, backgroundColor: '#3d3c3cff' }}>
      <View style={{ alignSelf: 'center', marginTop: hp(8) }}>
        <Text
          style={{
            fontSize: wp(4.5),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Ubamm
        </Text>
        <Text
          style={{
            fontSize: wp(4.5),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Medicine Manager
        </Text>
      </View>

      <Image
        source={require('../../assets/images/onboarding6.png')}
        style={{
          width: '90%',
          height: '40%',
          alignSelf: 'center',
          marginTop: hp(5),
          backgroundColor: '#000',
        }}
      />

      <View style={{ marginTop: wp(10), marginLeft: wp(10) }}>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Set up your medicine reminders
        </Text>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Share your intakes with caregivers
        </Text>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Track your medicine intakes
        </Text>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Setup your trusted persons
        </Text>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Setup trusted-person reminders
        </Text>
      </View>

      <TouchableOpacity style={{ marginTop: wp(10), marginLeft: wp(13) }}>
        <Text
          style={{ fontSize: wp(4.2), fontWeight: '700', color: '#20d4cbff' }}
        >
          One App, Freemium Access
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
      onPress={()=>navigation.navigate("signUp")}
        style={{
          width: '90%',
          height: '5.5%',
          alignSelf: 'center',
          justifyContent: 'center',
          marginTop: wp(10),
          borderRadius: 25,
          backgroundColor: '#9c3636ff',
        }}
      >
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Let's Start
        </Text>
      </TouchableOpacity>
    </View>
  );
}
