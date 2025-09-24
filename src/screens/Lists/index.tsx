import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { wp } from '../../enums/styleGuide';
import { getAllListstk } from '../../Apis/Apis';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window'); // Get screen width for responsive layout

export default function Lists() {
  const [lists, setLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchSocialLists = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      const token = await AsyncStorage.getItem('token');
      console.log('📌 Token:', token);

      if (!token || token === 'null') {
        setErrorMsg('Login required. Please log in to view lists.');
        return;
      }

      const response = await getAllListstk(1, 20, token);
      console.log('✅ List API Response:', response);

      let finalListData: any[] = [];

      if (response.success) {
        if (Array.isArray(response.data)) {
          finalListData = response.data;
        } else if (Array.isArray(response.data?.lists)) {
          finalListData = response.data.lists;
        } else {
          throw new Error('Unexpected response format');
        }
      } else {
        throw new Error(response.error || 'No lists found');
      }

      if (finalListData.length > 0) {
        setLists(finalListData);
        console.log('🧪 Final list data:', finalListData);
      } else {
        setErrorMsg('No lists found.');
        setLists([]);
      }
    } catch (error: any) {
      console.error('🔥 fetchSocialLists Error:', error.message);
      setErrorMsg(error.message || 'Failed to load data. Please try again.');
      setLists([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchSocialLists();
    }, [])
  );

  const renderItem = ({ item }: { item: any }) => {
    let imageUrl = item?.image;
    if (!imageUrl) {
      imageUrl = 'https://via.placeholder.com/150?text=No+Image';
    } else if (!imageUrl.startsWith('http')) {
      imageUrl = `https://collezione-backend.vercel.app/${imageUrl}`;
    }

    return (
      <View style={styles.itemContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
          onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
        />
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{errorMsg}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lists}
        renderItem={renderItem}
        keyExtractor={(item, index) => item._id || index.toString()}
        numColumns={3}
        contentContainerStyle={styles.flatListContent}
        columnWrapperStyle={styles.columnWrapper}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No lists available.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333030ff',
  },
  flatListContent: {
    paddingHorizontal: wp(2),
    paddingTop: wp(5),
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  itemContainer: {
    width: (width - wp(8)) / 3, // Adjust for padding and spacing
    margin: wp(1),
  },
  image: {
    width: '100%',
    height: wp(30),
    borderRadius: 12,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333030ff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333030ff',
    paddingHorizontal: wp(5),
  },
  errorText: {
    color: '#fff',
    fontSize: wp(4),
    textAlign: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: wp(4),
    textAlign: 'center',
    padding: wp(5),
  },
});