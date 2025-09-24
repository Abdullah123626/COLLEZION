import { View, Image, FlatList, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import React, { useState, useCallback } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Trending() {
  const [trendingData, setTrendingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation();

  const fetchTrendingArt = useCallback(async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        setError('Token not found. Please log in again.');
        setTrendingData([]);
        return;
      }

      const response = await fetch(`https://collezione-backend.vercel.app/api/artwork`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const json = await response.json();
      console.log('Trending API Response:', json);

      if (response.ok && json.success !== false) {
        const artworks = json.artworks || json.data || json;
        setTrendingData(Array.isArray(artworks) ? artworks : []);
        setError(null);
      } else {
        setError(json.message || 'Failed to load trending artworks.');
        setTrendingData([]);
      }
    } catch (err) {
      console.log('Fetch Error:', err);
      setError('Something went wrong while fetching trending artworks.');
      setTrendingData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      setTrendingData([]);
      setError(null);
      fetchTrendingArt();
    }, [fetchTrendingArt])
  );

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={{ margin: wp(2.5) }}
      onPress={() =>
        navigation.navigate('disTouuchable', {
          title: item.title,
          artist: item.artist,
          date: item.date,
          image: item.image?.startsWith('http')
            ? item.image
            : `https://collezione-backend.vercel.app/${item.image}`,
        })
      }
    >
      <Image
        source={{
          uri: item.image?.startsWith('http')
            ? item.image
            : `https://collezione-backend.vercel.app/${item.image}`,
        }}
        style={{
          width: wp(30),
          height: wp(30),
          borderRadius: 12,
          backgroundColor: '#000',
        }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#333030ff', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, backgroundColor: '#333030ff', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#333030ff' }}>
      <FlatList
        data={trendingData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        contentContainerStyle={{
          marginTop: wp(10),
          alignSelf: 'center',
          paddingBottom: 20,
        }}
      />
    </View>
  );
}
