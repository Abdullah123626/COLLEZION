import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';

export default function newSearchList(props: any) {
  const { navigation } = props;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleTitleChange = (text: string) => {
    if (text.length <= 50) {
      setTitle(text);
    } else {
      Alert.alert('Character Limit', 'Only 50 characters allowed for Title.');
    }
  };

  const handleDescriptionChange = (text: string) => {
    if (text.length <= 100) {
      setDescription(text);
    } else {
      Alert.alert(
        'Character Limit',
        'Only 100 characters allowed for Description.'
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.82)' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ minHeight: hp(100), justifyContent: 'flex-start' }}>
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
                  width: 16,
                  height: 16,
                  tintColor: '#FFFFFF',
                  marginTop: wp(1),
                }}
              />
            </TouchableOpacity>
            <Text
              style={{
                fontSize: wp(5),
                fontWeight: '900',
                color: '#FFFFFF',
              }}
            >
              New Lists
            </Text>
          </View>

          <TextInput
            placeholder="Title (max 50 character)"
            placeholderTextColor={'#9696969c'}
            value={title}
            onChangeText={handleTitleChange}
            style={{
              width: '90%',
              height: '8.5%',
              marginTop: wp(10),
              alignSelf: 'center',
              borderRadius: 12,
              borderWidth: 1,
              borderColor: 'grey',
              paddingHorizontal: wp(3),
              color: '#FFFFFF',
            }}
          />
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '400',
              color: 'grey',
              alignSelf: 'flex-end',
              marginRight: wp(6),
              marginTop: wp(1.5),
            }}
          >
            {title.length}/50
          </Text>

          <TextInput
            placeholder="Description (max 100 characters)"
            placeholderTextColor={'#9696969c'}
            value={description}
            onChangeText={handleDescriptionChange}
            multiline
            style={{
              width: '90%',
              height: '12.5%',
              marginTop: wp(6),
              alignSelf: 'center',
              borderRadius: 12,
              borderWidth: 1,
              borderColor: 'grey',
              paddingHorizontal: wp(3),
              color: '#FFFFFF',
            }}
          />
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '400',
              color: 'grey',
              alignSelf: 'flex-end',
              marginTop: wp(1.5),
              marginRight: wp(6),
            }}
          >
            {description.length}/100
          </Text>

          <View
            style={{
              width: '100%',
              height: 0.4,
              backgroundColor: 'grey',
              marginTop: wp(6),
            }}
          />

          <View
            style={{ marginTop: hp(60), marginLeft: wp(8), position: 'absolute' }}
          >
            <Image
              source={require('../../assets/images/locationlady.png')}
              style={{ width: wp(20), height: wp(35) }}
            />

            <TouchableOpacity
              style={{
                position: 'absolute',
                top: wp(2),
                right: wp(2),
                zIndex: 10,
              }}
            >
              <Image
                source={require('../../assets/icons/crosshair.png')}
                style={{ width: 20, height: 20, tintColor: '#FFFFFF' }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
