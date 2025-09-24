import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';
import { getAllMuseums } from '../../Apis/Apis';
import babelConfig from '../../../babel.config';

export default function museums() {
  const [museumData, setMuseumData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false); // KIDORA / abc
  const [galleryModalVisible, setGalleryModalVisible] = useState(false); // shared modal

  useEffect(() => {
    fetchMuseums();
  }, []);

  const fetchMuseums = async () => {
    try {
      const response = await getAllMuseums();
      if (response.success) {
        setMuseumData(response.data);
        console.log('Museums:', response.data);
      } else {
        Alert.alert('Error', response.error || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('API Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.76)' }}>
      {/* Header */}
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          flexDirection: 'row',
          gap: wp(5),
          alignSelf: 'center',
          marginTop: wp(10),
        }}
      >
        <Image
          source={require('../../assets/images/onboarding1.png')}
          style={{
            width: 50,
            height: 50,
            backgroundColor: '#00e1ffff',
            marginTop: wp(1),
          }}
        />
        {/* KIDORA */}
        <TouchableOpacity
          style={{ flexDirection: 'row' }}
          onPress={() => setModalVisible(true)}
        >
          <Text
            style={{ fontSize: wp(12), fontWeight: '900', color: '#d30000ff' }}
          >
            K
          </Text>
          <Text
            style={{ fontSize: wp(12), fontWeight: '900', color: '#80d9fcff' }}
          >
            i
          </Text>
          <Text
            style={{ fontSize: wp(12), fontWeight: '900', color: '#babd03ff' }}
          >
            d
          </Text>
          <Text
            style={{ fontSize: wp(12), fontWeight: '900', color: '#00b7ffff' }}
          >
            o
          </Text>
          <Text
            style={{ fontSize: wp(12), fontWeight: '900', color: '#c40303ff' }}
          >
            r
          </Text>
          <Text
            style={{ fontSize: wp(12), fontWeight: '700', color: '#b80000ff' }}
          >
            a
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>

      {/* abc */}
      <TouchableOpacity
        style={{
          width: '90%',
          height: '8%',
          alignSelf: 'center',
          marginTop: wp(10),
          backgroundColor: '#000',
          justifyContent: 'center',
        }}
        onPress={() => setModalVisible(true)}
      >
        <Text
          style={{
            fontSize: wp(3.5),
            fontWeight: '800',
            color: '#FFFFFF',
            alignSelf: 'center',
          }}
        >
          abc
        </Text>
      </TouchableOpacity>

      {/* Onboarding Image (shared modal) */}
      <TouchableOpacity onPress={() => setGalleryModalVisible(true)}>
        <Image
          source={require('../../assets/images/onboarding1.png')}
          style={{
            width: '90%',
            height: hp(30),
            alignSelf: 'center',
            marginTop: wp(5),
            resizeMode: 'contain',
            backgroundColor: 'black',
            borderTopLeftRadius: 18,
            borderTopRightRadius: 18,
          }}
        />
      </TouchableOpacity>

      {/* Gallery Name (shared modal) */}
      <TouchableOpacity
        onPress={() => setGalleryModalVisible(true)}
        style={{
          width: '90%',
          backgroundColor: '#000',
          alignSelf: 'center',
          height: hp(7),
          borderRadius: 1,
          justifyContent: 'center',
          marginTop: 15,
        }}
      >
        <Text
          style={{
            fontSize: wp(4.5),
            fontWeight: '800',
            alignSelf: 'center',
            color: '#FFFFFF',
          }}
        >
          Aurora Art Gallery
        </Text>
      </TouchableOpacity>

      {/* First Modal (KIDORA / abc) */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          onPress={() => setModalVisible(false)}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: '#000',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: wp(5),
              minHeight: hp(25),
            }}
          >
            <View
              style={{
                width: '15%',
                height: 4,
                backgroundColor: 'grey',
                alignSelf: 'center',
                borderRadius: 10,
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignSelf: 'center',
                marginTop: wp(16),
                gap: wp(2),
              }}
            >
              <Text
                style={{ fontSize: wp(20), fontWeight: '900', color: 'red' }}
              >
                K
              </Text>
              <Text
                style={{
                  fontSize: wp(20),
                  fontWeight: '900',
                  color: '#48ff00ff',
                }}
              >
                i
              </Text>
              <Text
                style={{
                  fontSize: wp(20),
                  fontWeight: '900',
                  color: '#eeff00ff',
                }}
              >
                d
              </Text>
              <Text
                style={{
                  fontSize: wp(20),
                  fontWeight: '900',
                  color: '#19f0ffff',
                }}
              >
                o
              </Text>
              <Text
                style={{ fontSize: wp(20), fontWeight: '900', color: 'red' }}
              >
                r
              </Text>
              <Text
                style={{ fontSize: wp(20), fontWeight: '900', color: 'red' }}
              >
                a
              </Text>
            </View>

            <Text
              style={{
                fontSize: wp(6),
                fontWeight: '700',
                marginTop: wp(8),
                color: '#FFF',
              }}
            >
              abc
            </Text>
            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '400',
                color: 'grey',
                marginTop: wp(5),
              }}
            >
              accd
            </Text>

            <View
              style={{
                width: '85%',
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignSelf: 'center',
                marginTop: wp(10),
              }}
            >
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/contactt.png')}
                  style={{ width: 20, height: 20, tintColor: 'green' }}
                />
                <Text style={{ fontSize: wp(4), color: '#FFF' }}>9:00</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/lock.png')}
                  style={{ width: 20, height: 20, tintColor: '#f949ffff' }}
                />
                <Text style={{ fontSize: wp(4), color: '#FFF' }}>6:00</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/vectorrryr.png')}
                  style={{ width: 20, height: 20, tintColor: '#ff64f2ff' }}
                />
                <Text style={{ fontSize: wp(4), color: '#FFF' }}>0</Text>
              </View>
            </View>

            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '900',
                marginTop: wp(7),
                color: '#FFF',
              }}
            >
              Visits date and time
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                width: '80%',
                alignSelf: 'center',
                marginTop: wp(3),
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: wp(4.5),
                    fontWeight: '900',
                    color: '#FFF',
                  }}
                >
                  31/07/25
                </Text>
                <View
                  style={{
                    width: hp(12),
                    height: 1,
                    backgroundColor: 'green',
                    borderRadius: 10,
                    marginTop: wp(3),
                  }}
                />
              </View>
              <View>
                <Text
                  style={{
                    fontSize: wp(4.5),
                    fontWeight: '900',
                    color: '#FFF',
                  }}
                >
                  10:42
                </Text>
                <View
                  style={{
                    width: hp(9),
                    height: 1,
                    backgroundColor: 'green',
                    borderRadius: 10,
                    marginTop: wp(3),
                  }}
                />
              </View>
            </View>

            <View style={{ marginTop: wp(5) }}>
              <Text
                style={{ fontSize: wp(4), fontWeight: '700', color: '#FFF' }}
              >
                Comments
              </Text>
              <TextInput
                placeholder="Enter your coments"
                placeholderTextColor="grey"
                style={{
                  width: '98%',
                  height: hp(12),
                  borderWidth: 1,
                  borderColor: 'green',
                  borderRadius: wp(4),
                  color: '#FFFFFF',
                  marginTop: wp(3),
                  paddingHorizontal: wp(3),
                }}
              />
            </View>

            <TouchableOpacity
              style={{
                width: '90%',
                height: '7.5%',
                marginTop: wp(10),
                borderRadius: wp(8),
                backgroundColor: '#31aa02ff',
                alignSelf: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '900',
                  color: '#FFFFFF',
                  alignSelf: 'center',
                }}
              >
                Check-in
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Shared Modal for Image & Gallery Text */}
      <Modal
        visible={galleryModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setGalleryModalVisible(false)}
      >
        <Pressable
          onPress={() => setGalleryModalVisible(false)}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
        >
          <Pressable
            style={{
              backgroundColor: '#000',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: wp(5),
              minHeight: hp(20),
            }}
          >
            <View
              style={{
                width: '15%',
                height: 3,
                backgroundColor: 'grey',
                alignSelf: 'center',
              }}
            ></View>
            <Image
              source={require('../../assets/images/onboarding5.png')}
              style={{
                width: wp(100),
                height: wp(40),
                marginTop: wp(10),
                resizeMode: 'contain',
              }}
            />
            <Text
              style={{
                fontSize: wp(6),
                fontWeight: '900',
                color: '#FFFFFF',
                marginTop: wp(5),
              }}
            >
              Aurora Art Gallery
            </Text>
            <Text
              style={{
                fontSize: wp(3),
                fontWeight: '300',
                color: 'grey',
                marginTop: wp(5),
              }}
            >
              1234 Crescent Avenue Downtown District New York, NY 10001 USA.
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                width: '80%',
                marginTop: wp(8),
                alignSelf: 'center',
              }}
            >
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/contactt.png')}
                  style={{ width: 20, height: 20, tintColor: 'green' }}
                />
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '500',
                    color: '#FFFFFF',
                  }}
                >
                  9:00
                </Text>
              </View>

              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/lock.png')}
                  style={{ width: 20, height: 20, tintColor: '#ff00ddff' }}
                />
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '500',
                    color: '#FFFFFF',
                  }}
                >
                  6:00
                </Text>
              </View>

              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <Image
                  source={require('../../assets/icons/vectorrryr.png')}
                  style={{ width: 20, height: 20, tintColor: '#ff00ddff' }}
                />
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '500',
                    color: '#FFFFFF',
                  }}
                >
                  {' '}
                  0
                </Text>
              </View>
            </View>

            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '700',
                marginTop: wp(7),
                color: '#FFFFFF',
              }}
            >
              Visits Date and Time
            </Text>

            <View
              style={{
                marginTop: wp(10),
                flexDirection: 'row',
                justifyContent: 'space-around',
                width: '80%',
                alignSelf: 'center',
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '900',
                    color: '#FFFFFF',
                    alignSelf: 'center',
                  }}
                >
                  31/07/25
                </Text>
                <View
                  style={{
                    width: hp(10),
                    height: 1.5,
                    backgroundColor: 'green',
                    marginTop: wp(3),
                  }}
                ></View>
              </View>

              <View>
                <Text
                  style={{
                    fontSize: wp(4),
                    fontWeight: '900',
                    color: '#FFFFFF',
                    alignSelf: 'center',
                  }}
                >
                  10:42
                </Text>
                <View
                  style={{
                    width: hp(8),
                    height: 1.5,
                    backgroundColor: 'green',
                    marginTop: wp(3),
                  }}
                ></View>
              </View>
            </View>

            <View style={{ marginTop: wp(8) }}>
              <Text
                style={{ fontSize: wp(4), fontWeight: '600', color: '#FFFFFF' }}
              >
                Comments
              </Text>
              <TextInput
                placeholder="Enter your comments"
                placeholderTextColor={'grey'}
                style={{
                  width: '98%',
                  height: hp(12),
                  borderColor: 'green',
                  borderWidth: 0.8,
                  borderRadius: 12,
                  marginTop: wp(2),
                  paddingHorizontal: wp(3),
                  color: '#FFFFFF',
                }}
              />
            </View>

            <TouchableOpacity
              style={{
                width: '98%',
                height: '7%',
                marginTop: wp(8),
                alignSelf: 'center',
                backgroundColor: '#0d7000ff',
                justifyContent: 'center',
                borderRadius: wp(20),
              }}
            >
              <Text
                style={{
                  fontSize: wp(4),
                  fontWeight: '700',
                  color: '#FFFFFF',
                  alignSelf: 'center',
                }}
              >
                Check-in
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
