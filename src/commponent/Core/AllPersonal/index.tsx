import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React, { useState, useCallback } from 'react';
import { wp } from '../../../enums/styleGuide';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserPersonalArtwork } from '../../../Apis/Apis'; // ✅ Make sure this API exists

const numColumns = 4;

export default function AllPersonal() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPersonalArtworks = async () => {
    try {
      setLoading(true);

      // Read token & userId
      let [token, userId] = await Promise.all([
        AsyncStorage.getItem('token'),
        AsyncStorage.getItem('userId'),
      ]);

      if (!token || !userId) {
        await new Promise((res) => setTimeout(res, 300));
        token = await AsyncStorage.getItem('token');
        userId = await AsyncStorage.getItem('userId');
      }

      if (!token || !userId) {
        Alert.alert('Session Expired', 'Please log in again.');
        setArtworks([]);
        return;
      }

      const result = await getUserPersonalArtwork(userId, 1); // Replace with correct API if needed
      console.log('🎨 Personal API result:', result);

      if (result.success && result.data?.artworks?.length > 0) {
        setArtworks(result.data.artworks);
      } else {
        setArtworks([]);
      }
    } catch (error) {
      console.error('❌ Fetch Error:', error);
      Alert.alert('Error', 'Failed to fetch personal artworks.');
      setArtworks([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPersonalArtworks();
    }, [])
  );

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={{ margin: wp(1.5) }}>
      <Image
        source={
          item.image
            ? { uri: item.image }
            : require('../../../assets/images/locationlady.png') // fallback
        }
        style={{
          width:
            (Dimensions.get('window').width - wp(3.5) * (numColumns + 1)) /
            numColumns,
          height: wp(35),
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
    <View style={{ flex: 1, paddingTop: wp(2), paddingHorizontal: wp(2), alignSelf: 'center' }}>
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
              source={require('../../../assets/images/locationlady.png')}
              style={{ width: wp(30), height: wp(30) }}
              resizeMode="contain"
            />
          </View>
        }
      />
    </View>
  );
}
