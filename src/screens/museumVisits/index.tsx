import { View, Text, Image, TouchableOpacity, Modal, Pressable } from 'react-native';
import React, { useState } from 'react';
import { hp, wp } from '../../enums/styleGuide';

export default function museumVisits(props:any) {
  const {navigation}=props
  const [firstModalVisible, setFirstModalVisible] = useState(false);
  const [sharedModalVisible, setSharedModalVisible] = useState(false);

  const openFirstModal = () => setFirstModalVisible(true);
  const openSharedModal = () => setSharedModalVisible(true);
  const closeModals = () => {
    setFirstModalVisible(false);
    setSharedModalVisible(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#292929ff' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', marginTop: wp(10), marginLeft: wp(5), gap: wp(10) }}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{ width: 16, height: 16, tintColor: '#FFFFFF', marginTop: wp(1) }}
          />
        </TouchableOpacity>
        <Text style={{ fontSize: wp(5.5), fontWeight: '800', color: '#FFFFFF' }}>
          Museum Visits
        </Text>
      </View>

      {/* First Touchable */}
      <TouchableOpacity
        onPress={openFirstModal}
        style={{
          width: '90%',
          height: '11%',
          backgroundColor: '#3a3939ff',
          alignSelf: 'center',
          marginTop: wp(5),
          borderRadius: wp(3),
        }}
      >
        <View style={{ flexDirection: 'row', marginTop: wp(3), marginLeft: wp(5), gap: wp(1) }}>
          <Text style={{ fontSize: wp(3.5), fontWeight: '500', color: '#FFFFFF' }}>
            Tester visited
          </Text>
          <Text style={{ fontSize: wp(3.5), fontWeight: '500', color: 'green' }}>abc</Text>
        </View>
        <View style={{ flexDirection: 'row', marginLeft: hp(36) }}>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: 'red' }}>K</Text>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: '#3cff00ff' }}>i</Text>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: 'yellow' }}>d</Text>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: '#03fff2ff' }}>o</Text>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: 'red' }}>r</Text>
          <Text style={{ fontSize: wp(3), fontWeight: '500', color: 'red' }}>a</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: wp(66),
            marginLeft: wp(5),
            marginTop: wp(2),
          }}
        >
          <Text style={{ fontSize: wp(3.5), fontWeight: '300', color: '#FFFFFF' }}> accd</Text>
          <Text style={{ fontSize: wp(3.5), fontWeight: '500', color: '#FFFFFF' }}>1 week</Text>
        </View>
      </TouchableOpacity>

      {/* Other Touchables */}
      {[
        { weeks: '3 weeks', comment: 'Nice Place' },
        { weeks: '3 weeks' },
        { weeks: '3 weeks' },
        { weeks: '4 weeks' },
        { weeks: '4 weeks' },
      ].map((item, index) => (
        <TouchableOpacity
          key={index}
          onPress={openSharedModal}
          style={{
            width: '90%',
            height: item.comment ? '11%' : '9%',
            backgroundColor: '#3a3939ff',
            alignSelf: 'center',
            marginTop: wp(5),
            borderRadius: wp(3),
          }}
        >
          <View style={{ flexDirection: 'row', marginTop: wp(3), marginLeft: wp(5), gap: wp(1) }}>
            <Text style={{ fontSize: wp(3.5), fontWeight: '500', color: '#FFFFFF' }}>
              Tester visited
            </Text>
            <Text style={{ fontSize: wp(3.5), fontWeight: '500', color: 'green' }}>Museum</Text>
          </View>
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '400',
              color: '#FFFFFF',
              marginLeft: hp(33.5),
              marginTop: wp(item.comment ? 1.5 : 3.5),
            }}
          >
            {item.weeks}
          </Text>
          {item.comment && (
            <Text
              style={{
                fontSize: wp(3),
                fontWeight: '400',
                color: '#eef108ff',
                marginLeft: wp(5),
                marginTop: wp(3),
              }}
            >
              {item.comment}
            </Text>
          )}
        </TouchableOpacity>
      ))}

      {/* First Modal */}
      <Modal visible={firstModalVisible} transparent animationType="slide" onRequestClose={closeModals}>
        <Pressable
          onPress={closeModals}
          style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: '#000',
              padding: wp(5),
              borderTopLeftRadius: wp(5),
              borderTopRightRadius: wp(5),
              minHeight: hp(25),
            }}
          >
            <View style={{ width: '15%', height: 3, alignSelf: 'center', marginTop: wp(2), backgroundColor: 'grey' }} />
            <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: wp(10) }}>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: 'red' }}>K</Text>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: '#5bff5bff' }}>i</Text>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: '#fff34aff' }}>d</Text>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: '#0cdbffff' }}>o</Text>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: '#ff0000ff' }}>r</Text>
              <Text style={{ fontSize: wp(20), fontWeight: '700', color: '#ff0000ff' }}>a</Text>
            </View>
            <Text style={{ fontSize: wp(6), fontWeight: '900', color: '#FFFFFF', marginTop: wp(5), marginLeft: wp(5) }}>
              abc
            </Text>
            <Text style={{ fontSize: wp(4), fontWeight: '300', color: 'grey', marginTop: wp(5), marginLeft: wp(5) }}>
              accd
            </Text>
            <View
              style={{
                width: '80%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hp(3),
                alignSelf: 'center',
              }}
            >
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <TouchableOpacity>
                <Image source={require('../../assets/icons/contactt.png')} style={{ width: 20, height: 20, tintColor: 'green' }} />
                </TouchableOpacity>
                <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>9:00</Text>
                
              </View>
              <View style={{ flexDirection: 'row', gap: wp(2) }}>

                <TouchableOpacity>
                <Image source={require('../../assets/icons/lock.png')} style={{ width: 20, height: 20, tintColor: '#ff00d4ff' }} />
                </TouchableOpacity>
                <Text style={{ fontSize: wp(4), fontWeight: '500', color: '#FFFFFF' }}>6:00</Text>
                
              </View>
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <TouchableOpacity>
                <Image source={require('../../assets/icons/vectorrryr.png')} style={{ width: 20, height: 20, tintColor: '#ff00d4ff' }} />
                 </TouchableOpacity>
                <Text style={{ fontSize: wp(4), color: '#FFFFFF' }}>0</Text>
               
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Shared Modal */}
      <Modal visible={sharedModalVisible} transparent animationType="slide" onRequestClose={closeModals}>
        <Pressable
          onPress={closeModals}
          style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: '#000',
              padding: wp(5),
              borderTopLeftRadius: wp(5),
              borderTopRightRadius: wp(5),
              minHeight: hp(25),
            }}
          >
            <View style={{ width: '15%', height: 3, backgroundColor: 'grey', alignSelf: 'center', marginTop: wp(2), borderRadius: 20 }} />
            <View
              style={{
                width: '80%',
                alignSelf: 'center',
                marginTop: hp(40),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <TouchableOpacity>
                <Image source={require('../../assets/icons/contactt.png')} style={{ width: 20, height: 20, tintColor: 'green' }} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Image source={require('../../assets/icons/lock.png')} style={{ width: 20, height: 20, tintColor: '#ff00eaff' }} />
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', gap: wp(2) }}>
                <TouchableOpacity>
                  <Image source={require('../../assets/icons/vectorrryr.png')} style={{ width: 20, height: 20, tintColor: '#ff00eaff' }} />
                </TouchableOpacity>
                <Text style={{ fontSize: wp(4), color: '#FFFFFF' }}>0</Text>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
