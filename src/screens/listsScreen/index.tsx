import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient'; // ✅ gradient import

const API_URL = 'https://collezione-backend.vercel.app/api/get-lists'; // ✅ Replace with your actual endpoint

export default function listsScreen(props: any) {
  const { navigation } = props;

  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLists = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        console.warn('No token found');
        return;
      }

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response?.data?.lists) {
        setLists(response.data.lists);
      }
    } catch (error) {
      console.error('Error fetching lists:', error?.response || error?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLists();
  }, []);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        padding: wp(4),
        borderBottomColor: '#444',
        borderBottomWidth: 1,
      }}
    >
      <Text style={{ color: '#fff', fontSize: wp(4.2), fontWeight: '600' }}>
        {item?.title || 'Untitled List'}
      </Text>
      {item?.description ? (
        <Text style={{ color: '#aaa', fontSize: wp(3.4), marginTop: 2 }}>
          {item.description}
        </Text>
      ) : null}
    </View>
  );

  return (
    <LinearGradient
      colors={['#616161', '#000000']} // ✅ gradient applied
      style={{ flex: 1 }}
    >
      {/* Header */}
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
          Lists({lists.length})
        </Text>
      </View>

      {/* Loader / Data */}
      {loading ? (
        <ActivityIndicator style={{ marginTop: wp(20) }} size="large" color="#fff" />
      ) : lists.length === 0 ? (
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '300',
            alignSelf: 'center',
            marginTop: wp(15),
            color: 'grey',
          }}
        >
          no lists found
        </Text>
      ) : (
        <FlatList
          data={lists}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          style={{ marginTop: wp(5) }}
        />
      )}
    </LinearGradient>
  );
}
