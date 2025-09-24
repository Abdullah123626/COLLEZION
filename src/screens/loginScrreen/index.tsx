import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';

export default function loginScrreen(props:any) {
    const {navigation} =props
  return (
    <View style={{ flex: 1, backgroundColor: '#333030ff' }}>
      <View style={{ alignSelf: 'center', marginTop: hp(13) }}>
        <Text
          style={{ fontSize: wp(4.8), fontWeight: '500', color: '#FFFFFF' }}
        >
          Never Miss a Dose with{' '}
        </Text>
        <Text
          style={{
            fontSize: wp(4.8),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Your Trusted-Person{' '}
        </Text>
        <Text
          style={{
            fontSize: wp(4.8),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Medicine Reminder
        </Text>
      </View>

      <Image
        source={require('../../assets/images/onboarding5.png')}
        style={{
          width: wp(90),
          height: wp(80),
          alignSelf: 'center',
          marginTop: hp(7),
        }}
      />
      <View style={{ alignSelf: 'center', marginTop: hp(10) }}>
        <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>
          Get timely reminders from someone you{' '}
        </Text>
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          trust IF you miss a dose, so you stay on{' '}
        </Text>
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          track with your health effortlessly{' '}
        </Text>
      </View>

      <TouchableOpacity
      onPress={()=>navigation.navigate("login2")}
        style={{
          width: '90%',
          height: '5.5%',
          alignSelf: 'center',
          justifyContent: 'center',
          marginTop: wp(10),
          backgroundColor: '#ff8945a9',
          borderRadius: 25,
        }}
      >
        <Text
          style={{
            fontSize: wp(4.5),
            fontWeight: '500',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          Next
        </Text>
      </TouchableOpacity>
    </View>
  );
}
