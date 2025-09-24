import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function NewScreen() {
  const [imageData, setImageData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const fetchImages = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        Alert.alert('Token missing', 'Please login again.');
        setImageData([]);
        return;
      }

      const res = await axios.get('https://collezione-backend.vercel.app/api/artwork', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setImageData(res.data.data);
      } else {
        Alert.alert('Error', 'No data received from server.');
        setImageData([]);
      }
    } catch (error) {
      console.error('Error fetching images:', error);
      Alert.alert('API Error', error.message || 'Something went wrong.');
      setImageData([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchImages();
    }, [])
  );

  const renderItem = ({ item }) => {
    const imageUrl = item.image?.startsWith('http')
      ? item.image
      : `https://collezione-backend.vercel.app/${item.image}`;

    return (
      <TouchableOpacity
        style={styles.imageContainer}
        onPress={() => navigation.navigate('disTouuchable', { image: imageUrl })}
      >
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={imageData}
        renderItem={renderItem}
        keyExtractor={(item, index) => item._id || index.toString()}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333030ff',
    paddingTop: wp(5),
  },
  flatListContent: {
    paddingBottom: hp(5),
    paddingHorizontal: wp(2),
    justifyContent: 'center',
  },
  imageContainer: {
    margin: wp(1.5),
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: wp(28),
    height: wp(28),
    borderRadius: 12,
    backgroundColor: '#000',
  },
});
