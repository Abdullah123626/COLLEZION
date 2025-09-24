import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient'; // ✅ Import gradient

const API_URL = 'https://collezione-backend.vercel.app/api/get-visit-museums'; // ✅ Confirm this endpoint

export default function visitsScreen(props: any) {
  const { navigation } = props;

  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchVisits = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        console.warn('Token not found');
        return;
      }

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response?.data?.visits) {
        setVisits(response.data.visits);
      }
    } catch (error) {
      console.error('Error fetching museum visits:', error?.response || error?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        padding: wp(4),
        borderBottomWidth: 1,
        borderBottomColor: '#444',
      }}
    >
      <Text style={{ fontSize: wp(4), color: '#fff', fontWeight: '600' }}>
        {item?.museumName || 'Unknown Museum'}
      </Text>
      <Text style={{ fontSize: wp(3.5), color: '#aaa', marginTop: 2 }}>
        Visited on: {item?.visitDate || 'N/A'}
      </Text>
    </View>
  );

  return (
    <LinearGradient
      colors={['#616161', '#000000']} // ✅ Gradient applied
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
          Museums Visits
        </Text>
      </View>

      {/* Loader / Data */}
      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: wp(20) }} />
      ) : visits.length === 0 ? (
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '300',
            marginTop: wp(15),
            alignSelf: 'center',
            color: 'grey',
          }}
        >
          no museums visits found
        </Text>
      ) : (
        <FlatList
          data={visits}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ marginTop: wp(5) }}
        />
      )}
    </LinearGradient>
  );
}