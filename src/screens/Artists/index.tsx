import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
import { getAllListsj } from '../../Apis/Apis';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function Artists() {
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      fetchArtworks();
    }, [])
  );

  const fetchArtworks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await getAllListsj(); // API call

      if (response?.success && Array.isArray(response?.data?.data)) {
        setArtworks(response.data.data);
      } else {
        setError(response?.error || 'Failed to fetch artworks.');
        setArtworks([]);
      }
    } catch (err) {
      console.log('Error fetching artists:', err);
      setError('Something went wrong.');
      setArtworks([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const imageUrl = item.image?.startsWith('http')
      ? item.image
      : `https://collezione-backend.vercel.app/${item.image}`;

    return (
      <TouchableOpacity
        style={{ margin: wp(1.5) }}
        onPress={() =>
          navigation.navigate('newList', {
            image: imageUrl,
            title: item.title,
            artist: item.artist,
            date: item.date,
            id: item._id,
          })
        }
      >
        <Image
          source={{ uri: imageUrl }}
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
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#333030ff',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#333030ff',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white' }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#333030ff' }}>
      <FlatList
        data={artworks}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        contentContainerStyle={{
          marginTop: wp(5),
          alignItems: 'center',
        }}
      />
    </View>
  );
}
