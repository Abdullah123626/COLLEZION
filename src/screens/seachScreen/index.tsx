import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { getDiscover } from '../../Apis/Apis';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function searchScreen(props: any) {
  const { navigation } = props;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [selectedMuseum, setSelectedMuseum] = useState('ALL');
  const [selectedSearchBy, setSelectedSearchBy] = useState('TITLE');

  const fetchSearchResults = async (text: string) => {
    setQuery(text);
    if (text.trim().length === 0) {
      setResults([]);
      return;
    }

    setLoading(true);
    const token = await AsyncStorage.getItem('token');
    const response = await getDiscover(1, text, token || '');
    if (response.success) {
      setResults(response.data?.artworks || []);
    } else {
      setResults([]);
      console.error('Search error:', response.error);
    }
    setLoading(false);
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={{
        padding: wp(3),
        borderBottomColor: '#ffffff30',
        borderBottomWidth: 1,
      }}
      onPress={() => {
        navigation.navigate('artDetailScreen', { item });
      }}
    >
      <Text style={{ color: '#fff', fontSize: wp(3.5), fontWeight: '600' }}>
        {item.title} — {item.artist} ({item.date})
      </Text>
    </TouchableOpacity>
  );

  const renderFilterButton = (
    label: string,
    selected: string,
    setSelected: (val: string) => void
  ) => {
    const isSelected = selected === label;
    return (
      <TouchableOpacity
        onPress={() => setSelected(label)}
        style={{
          width: label === 'Harved' ? '27%' : '20%',
          height: hp(5),
          justifyContent: 'center',
          marginTop: wp(5),
          borderRadius: wp(6),
          backgroundColor: isSelected ? 'green' : 'transparent',
          borderWidth: isSelected ? 0 : 1,
          borderColor: 'grey',
        }}
      >
        <Text
          style={{
            fontSize: wp(4),
            fontWeight: '600',
            color: isSelected ? '#000' : '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.73)' }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View
          style={{
            width: wp(90),
            height: hp(6),
            alignSelf: 'center',
            marginTop: wp(7),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', marginLeft: wp(2), gap: 10 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../../assets/icons/backarrow.png')}
                style={{
                  width: 16,
                  height: 16,
                  tintColor: '#FFFFFF',
                  marginTop: wp(4.6),
                }}
              />
            </TouchableOpacity>
            <TextInput
              placeholder="search title, artist, year"
              placeholderTextColor={'#ffffff98'}
              style={{ color: '#FFFFFF', width: '85%' }}
              onChangeText={fetchSearchResults}
              value={query}
            />
          </View>

          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Image
              source={require('../../assets/icons/vectorrryr.png')}
              style={{
                width: 16,
                height: 16,
                tintColor: '#FFFFFF',
                marginTop: wp(4),
                marginRight: wp(3),
              }}
            />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#fff"
            style={{ marginTop: 20 }}
          />
        ) : (
          <View style={{ paddingHorizontal: wp(5), marginTop: wp(5) }}>
            {results.map((item: any, index: number) => (
              <View key={index}>{renderItem({ item })}</View>
            ))}
          </View>
        )}

        <TouchableOpacity
          onPress={() => navigation.navigate('newSearchList')}
          style={{
            width: '30%',
            height: hp(5),
            marginTop: hp(70),
            backgroundColor: '#477e00ff',
            justifyContent: 'center',
            borderRadius: 10,
            alignSelf: 'flex-start',
          }}
        >
          <Text
            style={{
              fontSize: wp(4),
              fontWeight: '500',
              color: '#FFFFFF',
              alignSelf: 'center',
            }}
          >
            Setup List
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          onPress={() => setModalVisible(false)}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end',
          }}
        >
          <TouchableWithoutFeedback>
            <View
              style={{
                backgroundColor: '#000000ff',
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                paddingBottom: wp(3),
              }}
            >
              {/* Modal Header */}
              <View
                style={{
                  width: '100%',
                  height: hp(7.5),
                  backgroundColor: 'green',
                  borderTopLeftRadius: 30,
                  borderTopRightRadius: 30,
                  justifyContent: 'center',
                }}
              >
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Image
                    source={require('../../assets/icons/crosshair.png')}
                    style={{
                      width: 20,
                      height: 20,
                      tintColor: '#FFFFFF',
                      alignSelf: 'flex-end',
                      marginRight: wp(5),
                    }}
                  />
                </TouchableOpacity>
              </View>

              {/* Museum Filter */}
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '400',
                  color: 'green',
                  marginTop: wp(2),
                  marginLeft: wp(5),
                }}
              >
                Muuseum
              </Text>

              <View
                style={{
                  marginLeft: wp(3),
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  width: wp(80),
                }}
              >
                {renderFilterButton('ALL', selectedMuseum, setSelectedMuseum)}
                {renderFilterButton('Harved', selectedMuseum, setSelectedMuseum)}
                {renderFilterButton('MET', selectedMuseum, setSelectedMuseum)}
              </View>


              <View style={{ marginLeft: wp(6), marginTop: wp(2) }}>
  {renderFilterButton('RIJKS', selectedMuseum, setSelectedMuseum)}
</View>
              <View
                style={{
                  width: '94%',
                  height: 1.5,
                  backgroundColor: 'grey',
                  alignSelf: 'center',
                  marginTop: wp(5),
                }}
              />

              {/* Search By Filter */}
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '600',
                  color: 'green',
                  marginTop: wp(2),
                  marginLeft: wp(5),
                }}
              >
                Search By
              </Text>

              <View
                style={{
                  marginLeft: wp(3),
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  width: wp(80),
                }}
              >
                {renderFilterButton('TITLE', selectedSearchBy, setSelectedSearchBy)}
                {renderFilterButton('ARTIST', selectedSearchBy, setSelectedSearchBy)}
                {renderFilterButton('YEAR', selectedSearchBy, setSelectedSearchBy)}
              </View>

              <View style={{ marginLeft: wp(6), marginTop: wp(2) }}>
            {renderFilterButton('TYPE', selectedSearchBy, setSelectedSearchBy)}
            </View>

              <TouchableOpacity
                style={{
                  width: '90%',
                  height: hp(5.5),
                  backgroundColor: 'green',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  marginTop: wp(5),
                  borderRadius: wp(6),
                }}
              >
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '700',
                    color: '#000',
                    alignSelf: 'center',
                  }}
                >
                  Apply Filters
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </Pressable>
      </Modal>
    </KeyboardAvoidingView>
  );
}
