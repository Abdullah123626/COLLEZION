import React, { useState } from 'react';
import {
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Text,
} from 'react-native';
import { wp, hp } from '../../enums/styleGuide';
import AllScreen from '../../commponent/AllScreen';
import PersonalScreen from '../../commponent/PersonalScreen';
import SavedScreen from '../../commponent/SavedScreen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function ArtWork(props: any) {
  const { navigation } = props;
  const [activeTab, setActiveTab] = useState('All');
  const [isFocused, setIsFocused] = useState(false); // 👈 for focus effect

  const renderContent = () => {
    switch (activeTab) {
      case 'All':
        return <AllScreen />;
      case 'Personal':
        return <PersonalScreen />;
      case 'Saved':
        return <SavedScreen />;
      default:
        return null;
    }  
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#000000' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <ScrollView style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          {/* Search Input with focus color change */}
          <TextInput
            placeholder="Search"
            placeholderTextColor="#999999"
            style={{
              width: '90%',
              height: wp(13),
              alignSelf: 'center',
              marginTop: wp(10),
              borderRadius: 20,
              borderWidth: 2,
              borderColor: isFocused ? 'green' : '#555', // 👈 change on focus
              paddingHorizontal: 25,
              color: isFocused ? 'green' : '#FFFFFF', // 👈 text color change
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />

          {/* Tabs */}
          <View
            style={{
              width: '87%',
              alignSelf: 'center',
              marginTop: wp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            {['All', 'Personal', 'Saved'].map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={{
                  width: wp(28),
                  height: wp(11),
                  borderRadius: wp(3.5),
                  backgroundColor: activeTab === tab ? 'green' : 'grey',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '400',
                    alignSelf: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  {tab}(0)
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/*  ADD Icons */}
          <View
            style={{
              alignSelf: 'center',
              marginTop: wp(30),
              flexDirection: 'row',
              gap: wp(2),
            }}
          >
            <MaterialCommunityIcons name="image" size={36} color="grey" />
            <FontAwesome
              name="align-justify"
              size={30}
              color="grey"
              style={{ top: 3.5 }}
            />
          </View>

          {/* Dynamic Content */}
          <View style={{ marginBottom: hp(10) }}>{renderContent()}</View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

 
