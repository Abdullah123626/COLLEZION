import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDiscoverj } from '../../Apis/Apis';

interface ArtDetailsType {
  artwork_id: number;
  title: string;
  artist: string;
  date: string;
  image: string;
}

const Discover = ({ museum = '' }: { museum: string }) => {
  const navigation = useNavigation();

  const [artworks, setArtworks] = useState<ArtDetailsType[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  const fetchDiscoverData = useCallback(
    async (pageNumber: number, activeToken: string) => {
      try {
        setLoading(true);
        const response = await getDiscoverj(pageNumber, museum, activeToken);

        if (
          response.success &&
          response.data &&
          Array.isArray(response.data.data)
        ) {
          const newArtworks = response.data.data;
          const more = !!response.data.hasMore;

          setHasMore(more);
          setArtworks(prev =>
            pageNumber === 1 ? newArtworks : [...prev, ...newArtworks]
          );
        } else {
          if (pageNumber === 1) setArtworks([]);
          setHasMore(false);
          if (response.error) {
            Alert.alert('Error', response.error);
          }
        }
      } catch (err) {
        console.log('API error:', err);
        Alert.alert('Error', 'Failed to fetch artwork data.');
      } finally {
        setLoading(false);
      }
    },
    [museum]
  );

  useFocusEffect(
    useCallback(() => {
      const fetchDataOnFocus = async () => {
        try {
          const storedToken = await AsyncStorage.getItem('token');
          if (!storedToken) {
            Alert.alert('Unauthorized', 'Token missing. Please log in.');
            return;
          }

          setToken(storedToken);
          setPage(1);
          fetchDiscoverData(1, storedToken);
        } catch (err) {
          Alert.alert('Error', 'Failed to load token.');
        }
      };

      fetchDataOnFocus();
    }, [museum])
  );

  const handleLoadMore = () => {
    if (!loading && hasMore && token) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchDiscoverData(nextPage, token);
    }
  };

  const renderItem = ({ item }: { item: ArtDetailsType }) => {
    const imageUrl = item?.image?.startsWith('http')
      ? item.image
      : `https://collezione-backend.vercel.app/${item.image}`;

    const handlePress = () => {
      navigation.navigate('disTouuchable', {
        artworkId: item.artwork_id,
        title: item.title,
        artist: item.artist,
        date: item.date, 
        image: imageUrl,
      });
    }; 
 
    return (
      <TouchableOpacity style={styles.card} onPress={handlePress}>
        {item?.image ? (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.image, styles.noImageBox]}>
            <Text style={styles.noImageText}>No Image</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {loading && page === 1 ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
        </View>
      ) : artworks.length === 0 ? (
        <Text style={styles.noDataText}>No artworks found.</Text>
      ) : (
        <FlatList
          data={artworks}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          contentContainerStyle={styles.gridContainer}
          numColumns={3} // ✅ changed from 4 to 3
          ListFooterComponent={
            loading ? (
              <View style={{ paddingVertical: hp(2) }}>
                <ActivityIndicator size="small" color="#4CAF50" />
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(2),
    backgroundColor: '#1e1e1e',
  },
  gridContainer: {
    paddingBottom: hp(5),
    justifyContent: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: wp(28),     // ✅ updated
    height: wp(28),    // ✅ updated
    margin: wp(2),
    borderRadius: wp(2),
    overflow: 'hidden',
    backgroundColor: '#2e2e2e',
    elevation: 2,
    alignSelf:"center"
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ccc',
  },
  noImageBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    color: '#888',
  },
  noDataText: {
    textAlign: 'center',
    fontSize: hp(2.2),
    color: '#888',
    marginTop: hp(10),
  },
});

export default Discover;
