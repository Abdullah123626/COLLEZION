import React, { useLayoutEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { hp, wp } from '../../enums/styleGuide';
import { useNavigation } from '@react-navigation/native';

import Trending from '../Trending';
import Artists from '../Artists';
import Styles from '../Styles';
import NewScreen from '../NewScreen/indx';
import Social from '../Social';
import Lists from '../Lists';
import Discover from '../Discover';

function CategoryButton({ title, selected, onPress }) {
  return (
    <TouchableOpacity
  style={{
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.9),
    marginRight: wp(2.5),
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: selected ? 3 : 1,
    borderBottomWidth: selected ? 2 : 0,   // 👈 underline only when selected
    borderBottomColor: selected ? 'grey' : 'transparent',
  }}
  onPress={onPress}
  activeOpacity={0.8}
>
  <Text
    style={{
      fontSize: wp(3.6),
      fontWeight: '600',
      color: selected ? '#fff' : '#ccc',
      letterSpacing: 0.5,
    }}
  >
    {title}
  </Text>
</TouchableOpacity>

  );
}


export default function HomeScreen() {
  const [selected, setSelected] = useState('Discover');
  const navigation = useNavigation();

  const data = [
    { id: '1', title: 'Discover'  },
    { id: '2', title: 'Trending' },
    { id: '3', title: 'Lists' },
    { id: '4', title: 'Artists' },
    { id: '5', title: 'NewScreen' },
    { id: '6', title: 'Social' },
    { id: '7', title: 'Styles' },
  ];

  const renderItem = ({ item }) => (
    <CategoryButton
      title={item.title}
      selected={selected === item.title}
      onPress={() => setSelected(item.title)}
    />
  );

  // ✅ Dynamically set the header title when tab is switched
  useLayoutEffect(() => {
    navigation.setOptions({ title: selected });
  }, [selected]);

  return (
    <View style={{ flex: 1, backgroundColor: '#333030ff' }}>
      {/* Category Tabs */}
      <View style={{ backgroundColor: '#333030ff', paddingTop: hp(1.5) }}>
        <FlatList
          data={data}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingHorizontal: wp(3),
            paddingVertical: hp(1),
            alignItems: 'center',
          }}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Selected Screen Content */}
      <View style={{ flex: 1 }}>
        {selected === 'Discover' && <Discover />}
        {selected === 'Trending' && <Trending />}
        {selected === 'Lists' && <Lists />}
        {selected === 'Artists' && <Artists />}
        {selected === 'NewScreen' && <NewScreen />}
        {selected === 'Social' && <Social />}
        {selected === 'Styles' && <Styles />}
      </View>
    </View>
  );
}
