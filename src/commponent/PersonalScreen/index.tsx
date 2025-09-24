import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native'; // ✅ import this

export default function PersonalScreen() {
  const navigation = useNavigation(); // ✅ use navigation hook

  return (
    <View style={{ flex: 1 }}>
      
      <Text
        style={{
          alignSelf: 'center',
          marginTop: wp(2),
          color: '#FFFFFF',
          fontSize: wp(7),
          fontWeight: '900',
        }}
      >
        No Personal ArtWork
      </Text>

      <View style={{ alignSelf: 'center', marginTop: wp(5) }}>
        <Text style={{ fontSize: wp(3.5), fontWeight: '300', color: 'grey' }}>
          Create your first personal artwork by tapping the{' '}
        </Text>
        <Text style={{ fontSize: wp(3.5), fontWeight: '300', color: 'grey' }}>
          button
        </Text>
      </View>

      {/* ✅ Navigate to NewArtwork on press */}
      <TouchableOpacity
        onPress={() => navigation.navigate('NewArtwork')}
          style={{
                  width: wp(14),
                  height: wp(14),
                  borderRadius: 30,
                  backgroundColor: 'green',
                  marginTop: hp(30),
                  marginLeft: hp(38),
                  justifyContent: 'center',
                }}
      >
        <Image
          source={require('../../assets/icons/vectorrryr.png')}
          style={{
            width: 16,
            height: 16,
            alignSelf: 'center',
            tintColor: '#FFFFFF',
          }}
        />
      </TouchableOpacity>
    </View>
  );
}
