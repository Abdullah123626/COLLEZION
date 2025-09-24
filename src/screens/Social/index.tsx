import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { hp, wp } from '../../enums/styleGuide';

export default function Social() {
  const navigation = useNavigation();

  const goToDisTouchable = (imageSource) => {
    navigation.navigate('disTouuchable', { image: Image.resolveAssetSource(imageSource).uri });
  };

  const renderCard = (title, subtitle, imageSource) => (
    <TouchableOpacity
      onPress={() => goToDisTouchable(imageSource)}
      style={{
        width: '90%',
        height: '13%',
        alignSelf: 'center',
        justifyContent: 'center',
        marginTop: wp(6),
        borderRadius: wp(3),
        backgroundColor: '#555555ff',
        flexDirection: 'row',
      }}
    >
      <View style={{ flexDirection: 'row', gap: wp(5), width: '70%', marginLeft: '7%' }}>
        <Image
          source={imageSource}
          style={{
            width: '18%',
            height: hp(14),
            marginTop: wp(0.5),
            marginLeft: wp(3),
          }}
        />
        <View style={{ marginTop: wp(5) }}>
          <Text style={{ fontSize: wp(4.2), fontWeight: '900', color: '#FFFFFF' }}>
            {title}
          </Text>
          <Text
            style={{
              fontSize: wp(3.5),
              fontWeight: '600',
              color: '#14ee00ff',
              marginTop: wp(1.5),
            }}
          >
            {subtitle}
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '35%',
          height: '30%',
          marginTop: hp(10.5),
          flexDirection: 'row',
          gap: wp(3),
          marginRight: wp(8),
        }}
      >
        <View style={{ flexDirection: 'row', gap: wp(1) }}>
          <Icon name="fire" size={12} color="yellow" />
          <Text style={{ fontSize: wp(3), fontWeight: '400', color: 'yellow' }}> 1</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: wp(1) }}>
          <Icon name="heart" size={12} color="#ea04ffff" />
          <Text style={{ fontSize: wp(3), fontWeight: '400', color: '#ea04ffff' }}>1</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: wp(1) }}>
          <Icon name="star" size={13} color="#51ff00ff" />
          <Text style={{ fontSize: wp(2.5), fontWeight: '400', color: '#51ff00ff' }}>
            5.0
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#353535ff' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(5) }}
      >
        {renderCard('San Arcangelo', 'Francois-Edouard Bertin', require('../../assets/images/onboarding1.png'))}
        {renderCard('Processional Cross', 'Northern Highlands artists', require('../../assets/images/onboarding2.png'))}
        {renderCard(
          'Preliminary study of vchiles and palanquines (Shayo Zuka) Vol.3',
          'Matsudaira Sadanobu',
          require('../../assets/images/onboarding3.png')
        )}
        {renderCard('Arcadian Museum', 'Arch', require('../../assets/images/onboarding4.png'))}
        {renderCard('Civil war in kyoto', 'Maekawa Gorel', require('../../assets/images/onboarding5.png'))}
        {renderCard('San Arcangelo', 'Francois-Edouard Bertin', require('../../assets/images/onboarding6.png'))}
      </ScrollView>
    </View>
  );
}