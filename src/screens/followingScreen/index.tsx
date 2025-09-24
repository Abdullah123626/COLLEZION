import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient'; // ✅ import gradient

const API_URL = 'https://collezione-backend.vercel.app/api/get-followings'; // replace with actual endpoint

export default function followingScreen(props: any) {
  const { navigation } = props;

  const [followings, setFollowings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFollowings = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        console.warn('No token found');
        return;
      }

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `${token}`,
        },
      });

      if (response?.data?.followings) {
        setFollowings(response.data.followings);
      }
    } catch (error) {
      console.error('Error fetching followings:', error?.response || error?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFollowings();
  }, []);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: wp(4),
        borderBottomColor: '#444',
        borderBottomWidth: 1,
      }}
    >
      <Image
        source={{ uri: item?.profileImage || 'https://via.placeholder.com/40' }}
        style={{ width: wp(10), height: wp(10), borderRadius: wp(5), marginRight: wp(3) }}
      />
      <Text style={{ color: '#fff', fontSize: wp(4) }}>{item?.username || 'Unnamed'}</Text>
    </View>
  );

  return (
    <LinearGradient
      colors={['#616161', '#000000']} // ✅ gradient applied
      style={{ flex: 1 }}
    >
      <View
        style={{
          flexDirection: 'row',
          marginTop: wp(10),
          marginLeft: wp(5),
          gap: wp(10),
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{
              width: 20,
              height: 20,
              tintColor: '#FFFFFF',
              marginTop: wp(1),
            }}
          />
        </TouchableOpacity>
        <Text style={{ fontSize: wp(5), fontWeight: '700', color: '#FFFFFF' }}>
          Following({followings.length})
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: wp(20) }} size="large" color="#fff" />
      ) : followings.length === 0 ? (
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '300',
            color: 'grey',
            marginTop: wp(15),
            alignSelf: 'center',
          }}
        >
          No followings found
        </Text>
      ) : (
        <FlatList
          data={followings}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          style={{ marginTop: wp(5) }}
        />
      )}
    </LinearGradient>
  );
}
