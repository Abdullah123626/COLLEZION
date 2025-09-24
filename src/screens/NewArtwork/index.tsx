import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
  Pressable,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import ImagePicker from 'react-native-image-crop-picker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';



export default function NewArtwork(props: any) {
  const { navigation } = props;
  const [image, setImage] = useState<any>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [pickerVisible, setPickerVisible] = useState(false); // ✅ New state for modal
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [date, setDate] = useState('');

  const openCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    })
      .then(img => setImage(img))
      .catch(() => {});
    setPickerVisible(false);
  };

  const openGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    })
      .then(img => setImage(img))
      .catch(() => {});
    setPickerVisible(false);
  };

  const handleSave = async () => {
    if (!title || !artist || !date || !image) {
      Alert.alert('Missing Fields', 'Please complete all fields before saving.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'No token found. Please login again.');
        return;
      }

      const uri =
        Platform.OS === 'android' ? image.path : image.path.replace('file://', '');
      const extension = uri.split('.').pop() || 'jpg';
      const mime = image.mime || `image/${extension}`;
      const fileName = image.filename || `artwork_${Date.now()}.${extension}`;

      const formData = new FormData();
      formData.append('title', title);
      formData.append('artist', artist);
      formData.append('date', date);
      formData.append('image', {
        uri: uri,
        type: mime,
        name: fileName,
      });

      const response = await axios.post(
        'https://collezione-backend.vercel.app/api/artwork',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: ` ${token}`,
          },
        },
      );

      console.log('Upload success:', response.data);
      Alert.alert('Success', 'Artwork uploaded successfully!');
      navigation.goBack();
    } catch (error: any) {
      console.error('Upload error:', error.response?.data || error.message);
      Alert.alert(
        'Upload Failed',
        error.response?.data?.message || 'Something went wrong. Please try again.',
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#201f1fff' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: wp(10) }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            marginTop: wp(8),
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
                marginTop: wp(1.5),
              }}
            />
          </TouchableOpacity>
          <Text
            style={{ fontSize: wp(6), fontWeight: '700', color: '#FFFFFF' }}
          >
            Add New Artwork
          </Text>
        </View>

        {/* Image Picker */}
        <TouchableOpacity
          onPress={() => (image ? setPreviewVisible(true) : setPickerVisible(true))}
          style={{
            width: '93%',
            height: '40%',
            marginTop: wp(20),
            alignSelf: 'center',
            backgroundColor: '#272727ff',
            borderWidth: 2,
            borderStyle: 'dashed',
            borderColor: '#3f3f3fff',
            borderRadius: 20,
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {image ? (
            <Image
              source={{ uri: image.path }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          ) : (
            <>









              <View style={{flexDirection:"row",gap:wp(1),alignSelf:"center"}}>
                  <MaterialCommunityIcons name="image" size={30} color="grey" />

                    <FontAwesome name="align-justify" size={28} color="grey" style={{top: 3,}}/>

              </View>
              <Text
                style={{
                  fontSize: wp(3.4),
                  fontWeight: '300',
                  color: 'grey',
                  alignSelf: 'center',
                  marginTop: wp(3),
                }}
              >
                Tap to upload artwork image.
              </Text>
            </>
          )}
        </TouchableOpacity>

        {image && (
          <TouchableOpacity
            onPress={() => setPickerVisible(true)}
            style={{
              alignSelf: 'center',
              marginTop: wp(4),
              backgroundColor: '#2e2e2e',
              paddingHorizontal: wp(5),
              paddingVertical: wp(2),
              borderRadius: 10,
            }}
          >
            <Text style={{ color: 'white', fontSize: wp(3.2) }}>
              Change Image
            </Text>
          </TouchableOpacity>
        )}

        {/* Inputs */}
        <TextInput
          placeholder="Title"
          placeholderTextColor={'grey'}
          value={title}
          onChangeText={setTitle}
          style={{
            width: '90%',
            height: wp(14),
            alignSelf: 'center',
            marginTop: wp(15),
            borderWidth: 1,
            borderRadius: 12,
            borderColor: 'grey',
            paddingHorizontal: 15,
            color: '#FFFFFF',
          }}
        />

        <TextInput
          placeholder="Artist"
          placeholderTextColor={'grey'}
          value={artist}
          onChangeText={setArtist}
          style={{
            width: '90%',
            height: wp(14),
            borderWidth: 1,
            borderRadius: 12,
            marginTop: wp(5),
            alignSelf: 'center',
            paddingHorizontal: 15,
            borderColor: 'grey',
            color: '#FFFFFF',
          }}
        />

        <TextInput
          placeholder="Date"
          placeholderTextColor={'grey'}
          value={date}
          onChangeText={setDate}
          style={{
            width: '90%',
            height: wp(14),
            borderWidth: 1,
            borderRadius: 12,
            alignSelf: 'center',
            borderColor: 'grey',
            paddingHorizontal: 15,
            marginTop: wp(5),
            color: '#FFFFFF',
          }}
        />

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          style={{
            width: '90%',
            height: wp(14),
            marginTop: wp(10),
            borderRadius: 25,
            backgroundColor: '#358a04ff',
            alignSelf: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '400',
              color: '#FFFFFF',
              alignSelf: 'center',
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Preview Modal */}
      <Modal visible={previewVisible} transparent={true} animationType="fade">
        <Pressable
          onPress={() => setPreviewVisible(false)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.9)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image
            source={{ uri: image?.path }}
            style={{ width: '90%', height: '70%', resizeMode: 'contain' }}
          />
        </Pressable>
      </Modal>

      {/* ✅ Professional Picker Modal */}
      <Modal visible={pickerVisible} transparent={true} animationType="slide">
        <Pressable
          onPress={() => setPickerVisible(false)}
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}
        >
          <View
            style={{
              backgroundColor: '#2e2e2e',
              position: 'absolute',
              bottom: 0,
              width: '100%',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: wp(6),
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: wp(4.5),
                fontWeight: '600',
                marginBottom: wp(4),
                textAlign: 'center',
              }}
            >
              Select Image
            </Text>

            <TouchableOpacity
              onPress={openCamera}
              style={{
                backgroundColor: '#444',
                paddingVertical: wp(3.5),
                borderRadius: 12,
                marginBottom: wp(3),
              }}
            >
              <Text style={{ color: 'white', fontSize: wp(4), textAlign: 'center' }}>
                📷 Camera
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={openGallery}
              style={{
                backgroundColor: '#444',
                paddingVertical: wp(3.5),
                borderRadius: 12,
                marginBottom: wp(3),
              }}
            >
              <Text style={{ color: 'white', fontSize: wp(4), textAlign: 'center' }}>
                🖼️ Gallery
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setPickerVisible(false)}
              style={{
                backgroundColor: '#e53935',
                paddingVertical: wp(3.5),
                borderRadius: 12,
              }}
            >
              <Text style={{ color: 'white', fontSize: wp(4), textAlign: 'center' }}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
