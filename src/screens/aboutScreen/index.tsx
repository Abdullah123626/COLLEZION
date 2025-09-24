import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient'; // ✅ Import
import { hp, wp } from '../../enums/styleGuide';

export default function aboutScreen(props: any) {
  const { navigation } = props;
  return (
    <LinearGradient
      colors={['#707070ff', '#000000']} // ✅ Grey → Black gradient
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: wp(3), minHeight: hp(100) }}
      >
        {/* Top Back Button */}
        <View
          style={{
            flexDirection: 'row',
            marginTop: wp(7),
            marginLeft: wp(7),
            gap: wp(8),
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={require('../../assets/icons/backarrow.png')}
              style={{
                width: 20,
                height: 20,
                tintColor: '#FFFFFF',
                marginTop: wp(1),
              }}
            />
          </TouchableOpacity>
          <Text style={{ fontSize: wp(6), fontWeight: '700', color: '#FFFFFF' }}>
            About App
          </Text>
        </View>

        {/* Logo */}
        <View
          style={{
            marginTop: wp(15),
            alignSelf: 'center',
            flexDirection: 'row',
            gap: wp(1),
          }}
        >
          <Text style={{ fontSize: wp(10), fontWeight: '700', color: '#06a101ff' }}>C</Text>
          <Text
            style={{
              fontSize: wp(7.5),
              fontWeight: '700',
              color: '#129b00ff',
              marginTop: wp(2),
            }}
          >
            O L L E Z I O N E
          </Text>
        </View>

        {/* Body Content */}
        <View style={{ marginTop: wp(14), marginLeft: wp(7), width: '90%' }}>
          <Text style={{ fontSize: wp(4.3), fontWeight: '700', color: '#FFFFFF' }}>
            Welcome to collezione-your personal art
          </Text>
          <Text style={{ fontSize: wp(4.3), fontWeight: '700', color: '#FFFFFF' }}>
            companion.
          </Text>

          <Text
            style={{
              fontSize: wp(4.2),
              fontWeight: '300',
              color: 'grey',
              marginTop: wp(5),
              width: wp(92),
            }}
          >
            Collezione is a social platform for art lovers, inspired by the
            experience of letter box but tailored for art works and museum
            visits. Whether you're an art enthusiast or just starting to
            explore, this app helps you discover, appreciate, and track the
            artworks that inspire you.
          </Text>

          <Text
            style={{
              fontSize: wp(4.2),
              fontWeight: '700',
              color: '#ffffffff',
              marginTop: wp(5),
            }}
          >
            What You Can Do:
          </Text>

          {[
            { title: 'Explore Masterpieces', desc: 'Browse a rich collection of artworks from world-renowned museums like MET, Harvard Art Museums, and Rijksmuseum.' },
            { title: 'Save, Like & Review', desc: 'Keep track of your favorite pieces, share your thoughts, and rate what moves you.' },
            { title: 'Museums Check-Ins', desc: 'Log your museum visits and add your reflections, turning your trips into a visual diary.' },
            { title: 'Build Your Profile', desc: 'Create your own space with saved artworks, reviews, and activity history.' },
            { title: 'Connect With Others', desc: 'Follow fellow art lovers, view their collections, and get inspired through their experiences.' },
            { title: 'Smart Filters', desc: 'Find exactly what you’re looking for with filters by artists, period, museum or keyword.' },
          ].map((item, index) => (
            <View key={index}>
              <Text
                style={{
                  fontSize: wp(4.2),
                  fontWeight: '700',
                  color: '#ffffff',
                  marginTop: wp(5),
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  fontSize: wp(4.2),
                  fontWeight: '300',
                  color: 'grey',
                  marginTop: wp(1),
                  width: wp(90),
                }}
              >
                {item.desc}
              </Text>
            </View>
          ))}

          {/* Final Quote Section */}
          <View style={{ marginTop: wp(13), alignSelf: 'center', width: wp(84) }}>
            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '700',
                color: '#d6d5d5ff',
                alignSelf: 'center',
              }}
            >
              Whether you're curating your personal art
            </Text>
            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '700',
                color: '#d6d5d5ff',
                alignSelf: 'center',
              }}
            >
              gallery or staying connected with the art
            </Text>
            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '700',
                color: '#d6d5d5ff',
                alignSelf: 'center',
              }}
            >
              community, Collezione brings the world of art
            </Text>
            <Text
              style={{
                fontSize: wp(4),
                fontWeight: '700',
                color: '#d6d5d5ff',
                alignSelf: 'center',
              }}
            >
              closer to you - socially and personally.
            </Text>
          </View>

          {/* Bottom Section */}
          <View
            style={{
              width: '110%',
              height: 1,
              backgroundColor: 'grey',
              marginTop: wp(10),
              marginLeft: -wp(6),
            }}
          />
          <Text
            style={{
              fontSize: wp(3.4),
              fontWeight: '300',
              color: 'grey',
              alignSelf: 'center',
              marginTop: wp(3.2),
            }}
          >
            © 2024 Collezione. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
