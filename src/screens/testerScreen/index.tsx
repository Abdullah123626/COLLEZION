import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export default function testerScreen(props: any) {
  const { navigation } = props;
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(false);

  const userIdToFollow = '64e5d81e52ddf1c328e2e563'; // target user ID to follow

  const handleFollow = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('token');
      const loggedInUserId = await AsyncStorage.getItem('userId'); // optional, in case backend requires

      if (!token) {
        Alert.alert('Error', 'Login session expired. Please log in again.');
        return;
      }

      const response = await axios.post(
        'https://collezione-backend.vercel.app/api/follow-user',
        { userId: userIdToFollow },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('✅ Follow API Response:', response.data);

      if (response.data?.success) {
        setIsFollowing(true);
        Alert.alert('Success', 'You are now following the user.');
      } else {
        Alert.alert('Error', response.data?.message || 'Follow failed.');
      }
    } catch (error: any) {
      console.error('❌ Follow error:', error?.response?.data || error.message || error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'An unexpected error occurred.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#242020ff' }}>
      {/* Header */}
      <View>
        <Image
          source={require('../../assets/images/onboarding4.png')}
          style={{ width: '100%', height: hp(26), backgroundColor: 'black' }}
        />
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            width: 40,
            height: 40,
            borderRadius: 40,
            backgroundColor: 'green',
            position: 'absolute',
            marginTop: wp(7),
            marginLeft: wp(5),
            justifyContent: 'center',
          }}
        >
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{
              width: 20,
              height: 20,
              tintColor: '#FFFFFF',
              alignSelf: 'center',
            }}
          />
        </TouchableOpacity>
      </View>

      {/* Profile Info and Follow */}
      <View
        style={{
          marginTop: hp(4),
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '90%',
          alignSelf: 'center',
          height: '10%',
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              width: wp(18),
              height: wp(18),
              borderRadius: wp(16),
              borderWidth: 2,
              borderColor: 'green',
              justifyContent: 'center',
            }}
          >
            <Image
              source={require('../../assets/images/onboarding4.png')}
              style={{
                width: wp(17.4),
                height: wp(17.4),
                alignSelf: 'center',
                borderRadius: wp(16),
              }}
            />
          </View>
          <Text
            style={{
              fontSize: wp(5),
              fontWeight: '700',
              color: '#FFFFFF',
              marginLeft: wp(6),
              marginTop: wp(6),
            }}
          >
            Tester
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleFollow}
          disabled={loading || isFollowing}
          style={{
            width: '25%',
            height: '33%',
            backgroundColor: isFollowing ? 'gray' : 'yellow',
            justifyContent: 'center',
            borderRadius: 4,
            marginTop: wp(6),
            marginRight: wp(2),
          }}
        >
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '900',
              color: '#000',
              alignSelf: 'center',
            }}
          >
            {isFollowing ? 'Following' : loading ? '...' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Details Sections */}
      {[
        { title: 'Followers', value: 0, screen: '', color: 'grey' },
        { title: 'Following', value: 0, screen: 'followingScreen', color: '#32ff17ab' },
        { title: 'Artworks', value: 0, screen: 'newArtworkScreen', color: '#32ff17ab' },
        { title: 'Lists', value: 1, screen: 'listsScreen', color: '#32ff17ab' },
        { title: 'Museum Visits', value: 6, screen: 'museumVisits', color: '#32ff17ab', },
      ].map((item, index) => (
        <View
          key={index}
          style={{
            width: '90%',
            height: '6.5%',
            alignSelf: 'center',
            marginTop: wp(5),
            borderRadius: wp(4),
            backgroundColor: '#555555ff',
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              gap: wp(20),
            }}
          >
            <Text
              style={{
                fontSize: wp(3.4),
                fontWeight: '700',
                color: '#FFFFFF',
              }}
            >
              {item.title}
            </Text>

            <View style={{ flexDirection: 'row', gap: wp(7) }}>
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '700',
                  color: 'green',
                }}
              >
                {item.value}
              </Text>

              <TouchableOpacity
                onPress={
                  item.title === 'Followers' ? () => {} : () => navigation.navigate(item.screen)
                }
              >
                <Text
                  style={{
                    fontSize: wp(3.5),
                    fontWeight: '700',
                    color: item.color,
                  }}
                >
                  See Details
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
