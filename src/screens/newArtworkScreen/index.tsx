import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import AllArtwork from '../../commponent/Core/AllArtwork';
import AllPersonal from '../../commponent/Core/AllPersonal';
import AllSaved from '../../commponent/Core/AllSaved';

export default function newArtworkScreen(props: any) {
  const { navigation } = props;

  const [activeTab, setActiveTab] = useState('All');

  const tabs = [
    { label: 'All (19)', key: 'All' },
    { label: 'Personal (3)', key: 'Personal' },
    { label: 'Saved (16)', key: 'Saved' },
  ];

  const renderActiveComponent = () => {
    if (activeTab === 'All') return <AllArtwork />;
    if (activeTab === 'Personal') return <AllPersonal />;
    if (activeTab === 'Saved') return <AllSaved />;
    return null;
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#242020ff' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', marginTop: wp(8), marginLeft: wp(5), gap: wp(10) }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{ width: 16, height: 16, tintColor: '#FFFFFF', marginTop: wp(1.5) }}
          />
        </TouchableOpacity>
        <Text style={{ fontSize: wp(5), fontWeight: '700', color: '#FFFFFF' }}>Artworks</Text>
      </View>

      {/* Search */}
      <TextInput
        placeholder="Search"
        placeholderTextColor={'grey'}
        style={{
          width: '90%',
          borderRadius: 20,
          borderWidth: 0.5,
          borderColor: 'grey',
          alignSelf: 'center',
          marginTop: wp(10),
          paddingHorizontal: wp(5),
          color: '#FFFFFF',
        }}
      />

      {/* Tabs */}
      <View
        style={{
          width: wp(90),
          alignSelf: 'center',
          marginTop: wp(8),
          borderRadius: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={{
                width: '32%',
                height: hp(6),
                backgroundColor: isActive ? '#0a7a00ff' : '#575757ff',
                borderRadius: 14,
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: wp(3.5),
                  fontWeight: '600',
                  color: isActive ? '#FFFFFF' : '#000000',
                  alignSelf: 'center',
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Content Section */}
      <View style={{ flex: 1, marginTop: wp(5) }}>
        {renderActiveComponent()}
      </View>
    </View>
  );
}
