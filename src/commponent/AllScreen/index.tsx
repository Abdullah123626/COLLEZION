import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native'; // ✅ Import this

export default function AllScreen() {
  const navigation = useNavigation(); // ✅ Use this hook instead of props

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <TouchableOpacity>
       
      </TouchableOpacity>

      <Text
        style={{
          fontSize: wp(7),
          fontWeight: '900',
          alignSelf: 'center',
          marginTop: hp(1),
          color: '#FFFFFF',
        }}
      >
        No Artwork Found
      </Text>

      <View style={{ marginTop: wp(5), alignSelf: 'center' }}>
        <Text style={{ fontSize: wp(3.6), fontWeight: '300', color: 'grey' }}>
          Start building your collection by adding Personal
        </Text>
        <Text style={{ fontSize: wp(3.6), fontWeight: '300', color: 'grey' }}>
          artwork or saving from the discover section
        </Text>
      </View>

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
