// Screens/ProfileScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import Icons from 'react-native-vector-icons/MaterialIcons';
import {
  getUserDetails,
  updateUser,
  uploadImage,
  logout,
  getUserSavedArtwork,
  fetchFollowList,
  getLists,
  fetchUserMuseumVisits,
} from '../../Apis/Apis';

export default function ProfileScreen() {
  const [userData, setUserData] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    artwork: 0,
    followers: 0,
    following: 0,
    lists: 0,
    visits: 0,
  });
  const navigation = useNavigation();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        const token = await AsyncStorage.getItem('token');
        if (!token) {
          Alert.alert('Error', 'User not authenticated. Please log in.');
          navigation.navigate('splashScreen');
          return;
        }

        const userResponse = await getUserDetails(token);
        if (userResponse.success) {
          const user = userResponse.data;
          setUserData(user);
          setUsername(user.username || '');
          setImage(user.image || '');
          await AsyncStorage.setItem('userData', JSON.stringify(user));
        } else {
          const storedData = await AsyncStorage.getItem('userData');
          if (storedData) {
            const parsed = JSON.parse(storedData);
            setUserData(parsed);
            setUsername(parsed.username || '');
            setImage(parsed.image || '');
          } else {
            Alert.alert('Error', userResponse.error || 'Failed to load user data.');
          }
        }

        await fetchStats(token);
      } catch (e) {
        console.log('Failed to load user data:', e);
        Alert.alert('Error', 'Failed to load user data.');
      } finally {
        setLoading(false);
      }
    };
    loadUserData();
  }, [navigation]);

  const fetchStats = async (token: string) => {
    try {
      const userId = userData?._id || (await AsyncStorage.getItem('userId'));
      if (!userId) return;

      const artworkResponse = await getUserSavedArtwork(userId, 1);
      const artworkCount = artworkResponse.success
        ? (Array.isArray(artworkResponse.data)
            ? artworkResponse.data.length
            : artworkResponse.data?.artworks?.length || 0)
        : 0;

      const followersResponse = await fetchFollowList(userId, true, 1, 20);
      const followersCount = followersResponse.success
        ? (Array.isArray(followersResponse.data)
            ? followersResponse.data.length
            : followersResponse.data?.followers?.length || 0)
        : 0;

      const followingResponse = await fetchFollowList(userId, false, 1, 20);
      const followingCount = followingResponse.success
        ? (Array.isArray(followingResponse.data)
            ? followingResponse.data.length
            : followingResponse.data?.following?.length || 0)
        : 0;

      const listsResponse = await getLists(userId, 1);
      const listsCount = listsResponse.success
        ? (Array.isArray(listsResponse.data)
            ? listsResponse.data.length
            : listsResponse.data?.lists?.length || 0)
        : 0;

      const visitsResponse = await fetchUserMuseumVisits(userId);
      const visitsCount = visitsResponse.success
        ? (Array.isArray(visitsResponse.data)
            ? visitsResponse.data.length
            : visitsResponse.data?.visits?.length || 0)
        : 0;

      setStats({
        artwork: artworkCount,
        followers: followersCount,
        following: followingCount,
        lists: listsCount,
        visits: visitsCount,
      });
    } catch (e) {
      console.log('Failed to fetch stats:', e);
    }
  };

  const handleImagePick = async () => {
    try {
      const picked = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        compressImageQuality: 0.8,
      });

      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'User token not found.');
        return;
      }

      const uploadResponse = await uploadImage(picked.path, token);
      if (uploadResponse.url) {
        setImage(uploadResponse.url); // ✅ Save uploaded URL
      } else {
        Alert.alert('Error', 'Failed to upload image.');
      }
    } catch (error) {
      console.log('Image pick or upload failed:', error);
      Alert.alert('Error', 'Image selection or upload failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (!username?.trim()) {
        Alert.alert('Validation Error', 'Username cannot be empty.');
        return;
      }

      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'User token not found.');
        return;
      }

      // ✅ JSON payload because image is already uploaded and we have its URL
      const payload = { username, image };

      const response = await updateUser(payload, token);

      if (response.success) {
        const updated = { ...userData, username, image };
        setUserData(updated);
        await AsyncStorage.setItem('userData', JSON.stringify(updated));
        setEditing(false);
        Alert.alert('Success', 'Profile updated successfully!');
      } else {
        throw new Error(response.error || 'Update failed.');
      }
    } catch (error: any) {
      console.log('❌ Update error:', error);
      Alert.alert(
        'Error',
        error.message || 'Unable to connect to server. Please check your internet connection.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      if (token) {
        const logoutResponse = await logout(token);
        if (!logoutResponse.success) {
          console.log('Logout API error:', logoutResponse.error);
        }
      }
      await AsyncStorage.multiRemove(['userData', 'isSignedIn', 'token']);
      navigation.reset({
        index: 0,
        routes: [{ name: 'splashScreen' }],
      });
    } catch (error) {
      console.log('Logout error:', error);
      Alert.alert('Error', 'Failed to log out. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (label: string) => {
    switch (label) {
      case 'Artwork':
        navigation.navigate('artWork');
        break;
      case 'Followers':
        navigation.navigate('followersScreen');
        break;
      case 'Following':
        navigation.navigate('followingScreen');
        break;
      case 'Lists':
        navigation.navigate('listsScreen');
        break;
      case 'Visits':
        navigation.navigate('visitsScreen');
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: 'rgba(0, 0, 0, 0.76)' }}>
      {/* Profile Image */}
      <TouchableOpacity
        onPress={() => editing && handleImagePick()}
        style={{
          width: wp(28),
          height: wp(28),
          borderRadius: 80,
          borderWidth: 3,
          borderColor: '#117a03ff',
          backgroundColor: '#084100ff',
          alignSelf: 'center',
          marginTop: hp(4),
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          marginBottom: hp(2),
        }}
        activeOpacity={editing ? 0.7 : 1}
      >
        {image ? (
          <Image source={{ uri: image }} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
        ) : (
          <Image source={require('../../assets/images/onboarding1.png')} style={{ width: '100%', height: '100%' }} />
        )}
      </TouchableOpacity>

      {/* Username */}
      <View style={{ alignItems: 'center', marginTop: hp(1) }}>
        {editing ? (
          <TextInput
            value={username}
            onChangeText={setUsername}
            style={{
              fontSize: wp(7.5),
              fontWeight: 'bold',
              color: '#ffffff',
              borderBottomWidth: 1,
              borderBottomColor: '#117a03ff',
              width: '70%',
              textAlign: 'center',
            }}
          />
        ) : (
          <>
            <Text style={{ fontSize: wp(7.5), fontWeight: 'bold', color: '#ffffff' }}>
              {username || 'Username'}
            </Text>
            <Text style={{ fontSize: wp(4), color: 'grey', marginTop: wp(1) }}>
              @{username?.toLowerCase() || 'username'}
            </Text>
          </>
        )}
      </View>

      {/* Stats Section */}
      <View
        style={{
          width: '90%',
          alignSelf: 'center',
          marginTop: wp(10),
          backgroundColor: 'rgba(0, 0, 0, 0.49)',
          borderRadius: 20,
          paddingVertical: wp(6),
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          {[
            { label: 'Artwork', value: stats.artwork },
            { label: 'Followers', value: stats.followers },
            { label: 'Following', value: stats.following },
            { label: 'Lists', value: stats.lists },
            { label: 'Visits', value: stats.visits },
          ].map((item, i) => (
            <TouchableOpacity key={i} onPress={() => handleNavigate(item.label)}>
              <Text style={{ fontSize: wp(4), fontWeight: '600', color: '#FFFFFF', alignSelf: 'center' }}>
                {item.value}
              </Text>
              <Text style={{ fontSize: wp(3.4), fontWeight: '600', color: '#FFFFFF', marginTop: wp(1.5) }}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Menu Items */}
      {[
        {
          label: editing ? 'Save' : 'Edit Profile',
          icon: <Icons name="person" size={20} color="green" />,
          action: editing ? handleSave : () => setEditing(true),
        },
        {
          label: 'FAQs',
          icon: <Icons name="help-outline" size={20} color="green" />,
          action: () => navigation.navigate('faqsScreen'),
        },
        {
          label: 'About App',
          icon: <Icons name="info-outline" size={20} color="green" />,
          action: () => navigation.navigate('aboutScreen'),
        },
      ].map((item, index) => (
        <View
          key={index}
          style={{
            width: '90%',
            height: '4%',
            alignSelf: 'center',
            marginTop: wp(4),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', gap: hp(2) }}>
            {item.icon}
            <TouchableOpacity onPress={item.action}>
              <Text style={{ fontSize: wp(4), fontWeight: '400', color: '#FFFFFF' }}>{item.label}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* Logout */}
      <View
        style={{
          width: '90%',
          height: '4%',
          alignSelf: 'center',
          marginTop: wp(4),
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', gap: hp(2) }}>
          <Icons name="logout" size={20} color="#919191ff" />
          <TouchableOpacity onPress={handleLogout}>
            <Text style={{ fontSize: wp(4), fontWeight: '400', color: '#FFFFFF' }}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Loader */}
      {loading && (
        <ActivityIndicator size="large" color="#117a03" style={{ marginTop: 20, alignSelf: 'center' }} />
      )}
    </ScrollView>
  );
}
