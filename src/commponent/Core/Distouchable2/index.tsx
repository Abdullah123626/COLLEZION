import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
  TextInput,
  FlatList,
  Alert,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { HEIGHT, hp, wp } from '../../../enums/styleGuide';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Helper function to format time
const formatTimeAgo = timestamp => {
  const now = Date.now();
  const seconds = Math.floor((now - timestamp) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) {
    return Math.floor(interval) + ' years ago';
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + ' months ago';
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + ' days ago';
  }
  interval = seconds / 3600;
  if (interval > 1) {
    return Math.floor(interval) + ' hours ago';
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + ' minutes ago';
  }
  return 'Just now';
};

export default function Distouchable2() {
  const navigation = useNavigation();
  const route = useRoute();
  const { title, artist, date, image } = route.params || {};

  const [modalVisible, setModalVisible] = useState(false);
  const [commentModal, setCommentModal] = useState(false);
  const [ratingModal, setRatingModal] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [userProfileImage, setUserProfileImage] = useState(null);
  const [loggedInUsername, setLoggedInUsername] = useState('You');
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Use a unique key for each piece of content
  const contentKey = title + artist;

  // Load user data, comments, liked, and bookmarked states on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedUserData = await AsyncStorage.getItem('userData');
        if (storedUserData) {
          const parsed = JSON.parse(storedUserData);
          setUserProfileImage(parsed.image);
          setLoggedInUsername(parsed.username || 'You');
        }

        const storedComments = await AsyncStorage.getItem(
          `comments_${contentKey}`,
        );
        if (storedComments) {
          setComments(JSON.parse(storedComments));
        }

        const storedLiked = await AsyncStorage.getItem(`liked_${contentKey}`);
        if (storedLiked !== null) {
          setLiked(JSON.parse(storedLiked));
        }

        const storedBookmarked = await AsyncStorage.getItem(
          `bookmarked_${contentKey}`,
        );
        if (storedBookmarked !== null) {
          setBookmarked(JSON.parse(storedBookmarked));
        }
      } catch (e) {
        console.error('Failed to load data from AsyncStorage:', e);
      }
    };

    loadData();

    const intervalId = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);

    return () => clearInterval(intervalId);
  }, [contentKey]);

  // Save states to AsyncStorage whenever they change
  useEffect(() => {
    const saveState = async () => {
      try {
        await AsyncStorage.setItem(
          `liked_${contentKey}`,
          JSON.stringify(liked),
        );
        await AsyncStorage.setItem(
          `bookmarked_${contentKey}`,
          JSON.stringify(bookmarked),
        );
      } catch (e) {
        console.error('Failed to save state to AsyncStorage:', e);
      }
    };
    saveState();
  }, [liked, bookmarked, contentKey]);

  // Save comments to AsyncStorage whenever the comments array changes
  useEffect(() => {
    const saveComments = async () => {
      try {
        await AsyncStorage.setItem(
          `comments_${contentKey}`,
          JSON.stringify(comments),
        );
      } catch (e) {
        console.error('Failed to save comments to AsyncStorage:', e);
      }
    };
    saveComments();
  }, [comments, contentKey]);

  const handleCommentSubmit = () => {
    if (commentText.trim().length > 0) {
      setComments(prev => [
        {
          id: Date.now().toString(),
          user: loggedInUsername,
          timestamp: Date.now(),
          text: commentText,
        },
        ...prev,
      ]);
      setCommentText('');
      setCommentModal(false);
    }
  };

  const handleDeleteComment = id => {
    setComments(prevComments =>
      prevComments.filter(comment => comment.id !== id),
    );
  };

  const renderCommentItem = ({ item }) => (
    <View
      style={{
        width: '90%',
        alignSelf: 'center',
        marginTop: wp(5),
        borderRadius: wp(5),
        backgroundColor: '#000000ff',
        padding: wp(3),
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={
              userProfileImage
                ? { uri: userProfileImage }
                : require('../../assets/images/firsttimage.png')
            }
            style={{ width: 50, height: 50, borderRadius: wp(10) }}
          />
          <View style={{ marginLeft: wp(4) }}>
            <Text
              style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}
            >
              {item.user}
            </Text>
            <Text
              style={{ fontSize: wp(3), color: '#FFFFFF', marginTop: wp(1) }}
            >
              {formatTimeAgo(item.timestamp)}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => handleDeleteComment(item.id)}>
          <AntDesign name="delete" size={18} color="#ff0000ff" />
        </TouchableOpacity>
      </View>
      <Text
        style={{
          fontSize: wp(3.5),
          color: '#FFFFFF',
          marginTop: wp(3),
          marginLeft: wp(1),
        }}
      >
        {item.text}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#2b2b2bff' }}>
      {/* Full Image Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.95)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setModalVisible(false)}
        >
          <Image
            source={
              image
                ? { uri: image }
                : require('../../assets/images/onboarding5.png')
            }
            style={{ width: '100%', height: '100%', resizeMode: 'contain' }}
          />
        </Pressable>
      </Modal>

      {/* Comment Modal */}
      <Modal visible={commentModal} transparent animationType="fade">
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setCommentModal(false)}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: '#000',
              padding: wp(5),
              borderRadius: wp(3),
              width: '80%',
            }}
          >
            <Text
              style={{ color: 'green', fontSize: wp(5), fontWeight: '700' }}
            >
              Add your review
            </Text>

            <TextInput
              placeholder="Write something nice..."
              placeholderTextColor="#FFFFFF"
              style={{
                width: '100%',
                borderWidth: 1,
                marginTop: wp(5),
                color: '#fff',
                padding: wp(4),
              }}
              value={commentText}
              onChangeText={text => setCommentText(text)}
            />

            <View
              style={{
                width: '100%',
                height: 1,
                backgroundColor: '#FFFFFF',
                marginTop: wp(4),
              }}
            />

            {commentText.trim().length > 0 && (
              <TouchableOpacity
                style={{
                  width: '65%',
                  height: 45,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  marginTop: wp(8),
                  backgroundColor: 'green',
                  borderRadius: wp(2),
                }}
                onPress={handleCommentSubmit}
              >
                <Text
                  style={{
                    alignSelf: 'center',
                    color: '#FFFFFF',
                    fontSize: wp(4),
                    fontWeight: '600',
                  }}
                >
                  Submit Review
                </Text>
              </TouchableOpacity>
            )}
          </Pressable>
        </Pressable>
      </Modal>

      {/* Rating Modal */}
      <Modal visible={ratingModal} transparent animationType="fade">
        <Pressable
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setRatingModal(false)}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: '#000',
              padding: wp(5),
              borderRadius: wp(3),
              width: '80%',
            }}
          >
            <Text
              style={{
                color: 'green',
                fontSize: wp(5),
                fontWeight: '900',
                alignSelf: 'center',
              }}
            >
              Rate your experience
            </Text>

            <View
              style={{
                width: '80%',
                alignSelf: 'center',
                marginTop: wp(10),
                height: 60,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignSelf: 'center',
                  width: '70%',
                }}
              >
                {[1, 2, 3, 4, 5].map(val => (
                  <TouchableOpacity
                    key={val}
                    onPress={() => setSelectedRating(val)}
                  >
                    <SimpleLineIcons
                      name="star"
                      size={18}
                      color={val <= selectedRating ? 'yellow' : '#8a8787ff'}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {selectedRating > 0 && (
              <TouchableOpacity
                style={{
                  width: '70%',
                  height: 45,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'green',
                  borderRadius: wp(2),
                  marginTop: wp(5),
                }}
                onPress={() => {
                  setHasRated(true);
                  setRatingModal(false);
                }}
              >
                <Text
                  style={{
                    fontSize: wp(4.5),
                    fontWeight: '500',
                    color: '#FFFFFF',
                    alignSelf: 'center',
                  }}
                >
                  Submit
                </Text>
              </TouchableOpacity>
            )}
          </Pressable>
        </Pressable>
      </Modal>

      {/* Top Image & Back */}
      <View>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          activeOpacity={0.8}
        >
          <Image
            source={
              image
                ? { uri: image }
                : require('../../assets/images/onboarding5.png')
            }
            style={{ width: '100%', height: hp(25) }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: 'absolute',
            top: hp(4),
            left: wp(5),
            width: wp(10),
            height: wp(10),
            borderRadius: wp(30),
            backgroundColor: 'green',
            justifyContent: 'center',
          }}
        >
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{
              width: 20,
              height: 20,
              alignSelf: 'center',
              tintColor: '#FFFFFF',
            }}
          />
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text
        style={{
          fontSize: wp(6),
          fontWeight: '900',
          marginTop: wp(5),
          left: hp(3),
          color: 'green',
          width: '80%',
        }}
      >
        {title || 'Portrait of a Man'}
      </Text>

      {/* Artist */}
      <View
        style={{
          flexDirection: 'row',
          marginTop: wp(8),
          marginLeft: hp(6),
          gap: hp(1.5),
        }}
      >
        <FontAwesome name="user" size={20} color="#6b6b6bff" />
        <TouchableOpacity>
          <Text style={{ fontSize: wp(4), fontWeight: '700', color: 'green' }}>
            {artist || 'Alvan Clerk'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Date */}
      <View
        style={{
          flexDirection: 'row',
          marginTop: wp(5),
          marginLeft: hp(6),
          gap: hp(1.5),
        }}
      >
        <EvilIcons name="calendar" size={23} color="#6b6b6bff" />
        <TouchableOpacity>
          <Text style={{ fontSize: wp(4), fontWeight: '700', color: 'green' }}>
            {date || 'c. 1835'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View
        style={{
          width: '70%',
          marginTop: wp(12),
          alignSelf: 'center',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text style={{ fontSize: wp(4), fontWeight: '500', color: 'grey' }}>
            Likes
          </Text>
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '700',
              color: 'green',
              marginTop: wp(5),
              alignSelf: 'center',
            }}
          >
            {liked ? 1 : 0}
          </Text>
        </View>

        <View>
          <Text style={{ fontSize: wp(4), fontWeight: '500', color: 'grey' }}>
            Reviews
          </Text>
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '500',
              color: 'green',
              marginTop: wp(5),
              alignSelf: 'center',
            }}
          >
            {comments.length}
          </Text>
        </View>

        <View>
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '500',
              color: 'grey',
              alignSelf: 'center',
            }}
          >
            Rating
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: wp(20),
              marginTop: wp(5),
            }}
          >
            {[1, 2, 3, 4, 5].map(val => (
              <MaterialIcons
                key={val}
                name="star"
                size={18}
                color={
                  val <= selectedRating && hasRated ? 'yellow' : '#8a8787ff'
                }
              />
            ))}
          </View>
        </View>
      </View>

      {/* Bottom icons */}
      <View
        style={{
          width: '80%',
          alignSelf: 'center',
          marginTop: wp(10),
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        {[
          {
            icon: (
              <Icon
                name="bookmark"
                size={20}
                color={bookmarked ? 'green' : '#8a8787ff'}
              />
            ),
            onPress: () => setBookmarked(!bookmarked),
          },
          {
            icon: (
              <Icon
                name="heart"
                size={20}
                color={liked ? 'red' : '#8a8787ff'}
              />
            ),
            onPress: () => setLiked(!liked),
          },
          {
            icon: <Icon name="comment" size={20} color="#8a8787ff" />,
            onPress: () => setCommentModal(true),
          },
          {
            icon: <Icon name="star" size={20} color="#8a8787ff" />,
            onPress: () => setRatingModal(true),
          },
          {
            icon: <Icon name="align-right" size={20} color="#8a8787ff" />,
            onPress: () => {},
          },
        ].map((item, i) => (
          <View style={{ flexDirection: 'row' }} key={i}>
            <TouchableOpacity onPress={item.onPress}>
              {item.icon}
            </TouchableOpacity>
            <View
              style={{
                width: 0.5,
                height: 25,
                backgroundColor: '#424242ff',
                marginLeft: wp(5),
              }}
            />
          </View>
        ))}

        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Image
              source={require('../../assets/icons/vectorrryr.png')}
              style={{ width: 22, height: 20, tintColor: '#616161ff' }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={{
          width: wp(85),
          height: 1.2,
          backgroundColor: '#5e5e5eff',
          alignSelf: 'center',
          marginTop: wp(2),
        }}
      />

      {/* "No reviews yet" message */}
      {comments.length === 0 && (
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '500',
            color: 'grey',
            marginTop: wp(3),
            marginLeft: wp(7),
          }}
        >
          no reviews yet.
        </Text>
      )}

      {/* Comments */}
      <FlatList
        data={comments}
        keyExtractor={item => item.id}
        renderItem={renderCommentItem}
        contentContainerStyle={{ paddingBottom: wp(10) }}
      />
    </View>
  );
}
