import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient'; // ✅ Import gradient
import { hp, wp } from '../../enums/styleGuide';

const faqData = [
  { question: '1. What is Collezione?', answer: 'Collezione is a mobile app that helps you discover, save, and review artwork from around the world. It’s like Letterboxd but for art lovers, making it easy to explore and track your art journey.' },
  { question: '2. Is it free to use?', answer: 'Yes! Collezione is free to download and use. Some premium features may be introduced in the future, but the core experience is available to everyone.' },
  { question: '3. Where do the artworks come from?', answer: 'We use public APIs from top museums like the Harvard Art Museums, The MET, and the Rijksmuseum to bring you a rich collection of artworks.' },
  { question: '4. Can I rate and review artworks?', answer: 'Absolutely! You can like, rate (with stars and hearts), and leave a short review on any artwork you explore.' },
  { question: '5. How do museum check-ins work?', answer: 'You can manually log your museum visits by selecting the museum and adding a visit date. Optionally, you can add a personal note or review about your experience.' },
  { question: '6. Do I need to create an account?', answer: 'Yes! Creating an account allows you to save artworks, track visits, follow other users, and build your personal profile.' },
  { question: '7. Can I follow other users?', answer: 'Yes! You can follow other users, see their saved and reviewed artworks, and stay connected through their activity feed.' },
  { question: '8. Is there a way to search for specific artists and artworks?', answer: 'Yes! You can search and filter artworks by artist name, museum, historical period, or keywords.' },
  { question: '9. I\'m not an expert – is this app still for me?', answer: 'Definitely! Collezione is built for everyone – whether you\'re a casual museum visitor or an art history enthusiast. It\'s all about discovering and enjoying art at your own pace.' },
  { question: '10. Will new features be added?', answer: 'Yes! We are actively working on new updates, including features like location-based check-ins, curated collections, and advanced social tools.' },
];

export default function faqsScreen({ navigation }: any) {
  const [expandedStates, setExpandedStates] = useState(Array(faqData.length).fill(false));

  const toggleExpand = (index: number) => {
    const newStates = [...expandedStates];
    newStates[index] = !newStates[index];
    setExpandedStates(newStates);
  };

  return (
    <LinearGradient
      colors={['#707070ff', '#000000']} // ✅ Grey → Black gradient
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      {/* Header */}
      <View style={{ flexDirection: 'row', marginTop: wp(10), marginLeft: wp(5), gap: wp(10) }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/icons/backarrow.png')}
            style={{
              width: 16,
              height: 16,
              tintColor: '#FFFFFF',
              marginTop: wp(1.8),
            }}
          />
        </TouchableOpacity>
        <Text style={{ fontSize: wp(5.5), fontWeight: '700', color: '#FFFFFF' }}>FAQs</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: wp(20), marginTop: wp(10) }}
      >
        {faqData.map((item, index) => (
          <View
            key={index}
            style={{
              width: '90%',
              alignSelf: 'center',
              marginTop: wp(3),
              borderRadius: 10,
              backgroundColor: 'rgba(0, 0, 0, 0.76)',
              overflow: 'hidden',
              justifyContent: "center"
            }}
          >
            <TouchableOpacity
              onPress={() => toggleExpand(index)}
              style={{ paddingVertical: wp(4), paddingHorizontal: wp(4), justifyContent: 'center' }}
            >
              <Text style={{ fontSize: wp(4.2), fontWeight: '400', color: '#ffffffff' }}>
                {item.question}
              </Text>
            </TouchableOpacity>

            {expandedStates[index] && (
              <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.76)', padding: wp(3) }}>
                <Text style={{ fontSize: wp(3.6), color: 'grey', fontWeight: '300' }}>
                  {item.answer}
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}
