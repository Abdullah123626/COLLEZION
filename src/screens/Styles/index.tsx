// Screens/Lists.tsx

import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { wp, hp } from '../../enums/styleGuide';
import { useFocusEffect } from '@react-navigation/native';
import { getAllListsk } from '../../Apis/Apis';

export default function Lists() {
  const [lists, setLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchSocialLists = async (page: number = 1, append: boolean = false) => {
    try {
      setLoading(!append); // Only show loading indicator for initial fetch
      setErrorMsg('');

      const response = await getAllListsk(page, 20);

      if (response.success) {
        // Handle both possible response formats: { lists: [...] } or direct array
        const finalData = Array.isArray(response.data?.lists)
          ? response.data.lists
          : Array.isArray(response.data)
          ? response.data
          : [];

        if (finalData.length === 0) {
          setErrorMsg('No lists found.');
        }

        setLists((prev) => (append ? [...prev, ...finalData] : finalData));
      } else {
        setErrorMsg(response.error || 'Failed to fetch lists.');
      }
    } catch (error) {
      console.error('🔥 Fetch error:', error);
      setErrorMsg('An error occurred while loading lists.');
      if (!append) setLists([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchSocialLists(1);
    }, [])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchSocialLists(1);
  }, []);

  const renderItem = ({ item }: { item: any }) => {
    // Handle image URL with fallback
    const imageUrl =
      item?.image?.startsWith('http')
        ? item.image
        : item?.image
        ? `https://collezione-backend.vercel.app/${String(item.image).replace(/^\/+/, '')}`
        : 'https://via.placeholder.com/150'; // Fallback image

    return (
      <View style={styles.card}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
          onError={() => console.log(`Failed to load image: ${imageUrl}`)}
        />
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMsg}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lists}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        numColumns={3}
        contentContainerStyle={styles.flatList}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333030ff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333030ff',
  },
  flatList: {
    marginTop: wp(5),
    paddingHorizontal: wp(2), // Add padding for better spacing
    paddingBottom: hp(5),
  },
  card: {
    margin: wp(1), // Reduced margin for tighter grid
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: wp(30), // Adjusted to fit 3 columns with margins
    height: wp(30),
    borderRadius: 12,
    backgroundColor: '#000',
  },
  errorText: {
    color: '#fff',
    fontSize: wp(4),
    textAlign: 'center',
    paddingHorizontal: wp(5),
  },
});