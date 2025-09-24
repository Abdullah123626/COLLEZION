import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hp, wp } from '../../../enums/styleGuide';
import { getUserSavedArtwork } from '../../../Apis/Apis';

const numColumns = 4;

export default function AllArtwork() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSavedArtworks = async () => {
    try {
      setLoading(true);

      // Fetch from AsyncStorage
      let token = await AsyncStorage.getItem('token');
      let userId = await AsyncStorage.getItem('userId');

      // Retry once after delay if missing
      if (!token || !userId) {
        console.log('⏳ Token or userId missing, retrying...');
        await new Promise((res) => setTimeout(res, 300));
        token = await AsyncStorage.getItem('token');
        userId = await AsyncStorage.getItem('userId');
      }

      console.log('🔐 Token:', token);
      console.log('🧑‍🎨 UserId:', userId);

      if (!token || !userId) {
        Alert.alert('Session Expired', 'Please log in again.');
        setArtworks([]);
        return;
      }

      const result = await getUserSavedArtwork(userId, 1); // Page 1

      console.log('🎨 API Result:', result);

      if (result.success && result.data?.artworks?.length > 0) {
        setArtworks(result.data.artworks);
      } else {
        setArtworks([]);
      }
    } catch (error) {
      console.error('❌ Fetch Error:', error);
      Alert.alert('Error', 'Failed to fetch saved artworks.');
      setArtworks([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on screen focus
  useFocusEffect(
    useCallback(() => {
      fetchSavedArtworks();
    }, [])
  );

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={{ margin: wp(1.5) }}>
      <Image
        source={
          item.image
            ? { uri: item.image }
            : require('../../../assets/images/firsttimage.png')
        }
        style={{
          width:
            (Dimensions.get('window').width - wp(3.5) * (numColumns + 1)) /
            numColumns,
          height: wp(32),
          borderRadius: wp(2),
        }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="gray" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        paddingTop: wp(2),
        paddingHorizontal: wp(2),
        alignSelf: 'center',
      }}
    >
      <FlatList
        data={artworks}
        keyExtractor={(item) =>
          item._id?.toString() ?? Math.random().toString()
        }
        numColumns={numColumns}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ marginTop: wp(10), alignItems: 'center' }}>
            <Image
              source={require('../../../assets/images/firsttimage.png')}
              style={{ width: wp(30), height: wp(30) }}
              resizeMode="contain"
            />
          </View>
        }
      />
    </View>
  );
}
