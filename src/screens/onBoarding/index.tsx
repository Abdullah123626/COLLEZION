import React from 'react';
import { View, Text, Image } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import { wp } from '../../enums/styleGuide';

const CustomDot = ({ selected }) => (
  <View
    style={{
      width: selected ? 14 : 10,
      height: selected ? 14 : 10,
      borderRadius: 7,
      marginHorizontal: 5,
      backgroundColor: selected ? 'green' : '#ccc',
    }}
  />
);

export default function Simple({ navigation }) {
  const renderImageWithOverlay = (source, title, subtitle) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image
        source={source}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          resizeMode: 'center',
        }}
      />
      <View
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.67)',
          paddingVertical: 20,
          paddingHorizontal: 20,
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: wp(120),
          width: wp(100),
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: 22,
            fontWeight: '700',
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            color: '#ccc',
            fontSize: 14,
            textAlign: 'center',
            marginTop: 8,
          }}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );

  const pages = [
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding1.png'),
        'Welcome',
        'Your health journey starts here.'
      ),
      title: '',
      subtitle: '',
    },
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding2.png'),
        'Track Progress',
        'Monitor your activity and goals.'
      ),
      title: '',
      subtitle: '',
    },
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding3.png'),
        'Get Insights',
        'Personalized tips for a healthier life.'
      ),
      title: '',
      subtitle: '',
    },
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding4.png'),
        'Stay Motivated',
        'Daily reminders and achievements.'
      ),
      title: '',
      subtitle: '',
    },
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding5.png'),
        'Achieve Goals',
        'Plan, commit, and succeed.'
      ),
      title: '',
      subtitle: '',
    },
    {
      backgroundColor: '#000',
      image: renderImageWithOverlay(
        require('../../assets/images/onboarding6.png'),
        'Let’s Get Started',
        'Tap Done to begin your journey.'
      ),
      title: '',
      subtitle: '',
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <Onboarding
        pages={pages}
        showSkip={false}
        showNext={false}
        showDone={true}
        onDone={() => navigation.navigate('loginScreen')} // ✅ Go to loginScreen on Done press
        bottomBarColor="#333030ff"
        bottomBarHeight={140}
        bottomBarHighlight={false}
        imageContainerStyles={{ flex: 1, marginBottom: 0 }}
        DotComponent={CustomDot}
      />
    </View>
  );
}
