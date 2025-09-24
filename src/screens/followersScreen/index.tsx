import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchFollowList } from '../../Apis/Apis';
import LinearGradient from 'react-native-linear-gradient'; // ✅ import gradient

export default function followersScreen({ navigation }: any) {
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);

  const getFollowers = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
    const userId = await AsyncStorage.getItem('userId');

      if (!token || !userId) {
        console.warn('Missing token or user ID');
        return;
      }

      const response = await fetchFollowList(userId, true);

      if (response.success) {
        setFollowers(response.data?.followers || []);
      } else {
        console.warn('Fetch failed:', response.error);
      }
    } catch (err) {
      console.error('Failed to get followers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFollowers();
  }, []);

  const renderFollower = ({ item }: any) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: wp(3),
        borderBottomWidth: 0.5,
        borderBottomColor: 'gray',
        marginHorizontal: wp(4),
      }}
    >
      <Image
        source={{ uri: item.profileImage || 'https://via.placeholder.com/50' }}
        style={{
          width: wp(12),
          height: wp(12),
          borderRadius: wp(6),
          marginRight: wp(4),
        }}
      />
      <Text style={{ color: '#fff', fontSize: wp(4.2) }}>{item.username}</Text>
    </View>
  );

  return (
    <LinearGradient
      colors={['#5a5a5a','#000000', ]} // ✅ black → grey gradient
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
        <Text
          style={{ fontSize: wp(5.5), fontWeight: '700', color: '#FFFFFF' }}
        >
          Followers ({followers.length})
        </Text>
      </View>

      {/* Loader or Followers List */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#fff"
          style={{ marginTop: wp(20) }}
        />
      ) : followers.length === 0 ? (
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '300',
            color: 'grey',
            alignSelf: 'center',
            marginTop: wp(15),
          }}
        >
          no followers found
        </Text>
      ) : (
        <FlatList
          data={followers}
          keyExtractor={(item) => item._id}
          renderItem={renderFollower}
          style={{ marginTop: wp(5) }}
        />
      )}
    </LinearGradient>
  );
}
