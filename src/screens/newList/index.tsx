import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native';

export default function newList(props:any) {
    const {navigation} =props

    return (
    <View style={{ flex: 1, backgroundColor: '#242020ff' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TouchableOpacity onPress={()=> navigation.goBack()}>
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{
              width: 20,
              height: 20,
              tintColor: '#FFFFFF',
              marginTop: wp(8),
              marginLeft: wp(7),
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={{ flexDirection: 'row', marginTop: wp(5) }}>
          <Image
            source={require('../../assets/icons/redheart.png')}
            style={{ width: 30, height: 30, marginRight: wp(2) }}
          />
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '500',
              color: '#FFFFFF',
              marginRight: wp(4),
            }}
          >
            0
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={{
          fontSize: wp(5),
          fontWeight: '500',
          marginTop: wp(7),
          marginLeft: wp(8),
          color: '#FFFFFF',
        }}
      >
        New List One{' '}
      </Text>

      <Text
        style={{
          fontSize: wp(3.5),
          fontWeight: '300',
          color: '#FFFFFF',
          marginTop: wp(8),
          marginLeft: wp(8),
        }}
      >
        {' '}
        New List a
      </Text>

      <TouchableOpacity  onPress={()=> navigation.navigate('testerScreen')}>
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '500',
            color: 'green',
            marginTop: wp(15),
            marginLeft: hp(33),
          }}
        >
          created by Tester
        </Text>
        <View
          style={{
            width: '26%',
            height: 0.3,
            backgroundColor: 'green',
            marginTop: wp(0),
            marginLeft: hp(33),
          }}
        ></View>
      </TouchableOpacity>

      <View
        style={{ flexDirection: 'row', marginTop: wp(10), marginLeft: wp(8) }}
      >
        <Image
          source={require('../../assets/images/Frame2.png')}
          style={{ width: wp(22), height: wp(34), borderRadius: 5 }}
        />
        <Image
          source={require('../../assets/images/Frame3.png')}
          style={{
            width: wp(22),
            height: wp(34),
            marginLeft: wp(1),
            borderRadius: 5,
          }}
        />
      </View>
    </View>
  );
}
