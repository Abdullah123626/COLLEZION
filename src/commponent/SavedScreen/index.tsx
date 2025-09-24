import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native'; // ✅ Import navigation hook

export default function SavedScreen() {
  const navigation = useNavigation(); // ✅ Initialize navigation

  return (
    <View style={{ flex: 1 }}>

      <Text
        style={{
          fontSize: wp(7),
          fontWeight: '900',
          color: '#FFFFFF',
          marginTop: wp(2),
          alignSelf: 'center',
        }}
      >  
      
        No Saved Artwork
      </Text>

      <View style={{ alignSelf: 'center', marginTop: wp(3) }}>
        <Text style={{ fontSize: wp(3.5), fontWeight: '300', color: 'grey' }}>
          Save artwork from the discover section to see
        </Text>
        <Text style={{ fontSize: wp(3.5), fontWeight: '300', color: 'grey' }}>
          them here.
        </Text>
      </View>

      {/* ✅ Navigate to NewArtwork screen on press */}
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
