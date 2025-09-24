import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';  
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';  
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
      
import { hp, wp } from '../../enums/styleGuide';                                                                   
import homeScreen from '../homeScreen';
import museums from '../museums';
import artWork from '../artWork';
import searchScreen from '../seachScreen';
import ProfileScreen from '../profileScreen';


const Drawer = createDrawerNavigator();

function CustomDrawerContent(props: any) {
  const { navigation, state } = props;

  //  ✅ function to return icon for each route
  const getIcon = (routeName: string, focused: boolean) => {
    switch (routeName) {
      case 'Home':
        return (
          <AntDesign
            name="home"
            size={18} 
            color={focused ? 'black' : 'bold'}
            style={{ marginRight: wp(5) }}
          />
        );
      case 'Search':
        return (
          <Ionicons
            name="search"
            size={18}
            color={focused ? 'black' : '#000000d0'}
            style={{ marginRight: wp(5) }}
          />
        );
      case 'artWork':
        return (
          <Entypo
            name="images"
            size={18}
            color={focused ? 'black' : "bold"}
            style={{ marginRight: wp(5) }}
          />
        );
      case 'Museums':
        return (
          <FontAwesome6
            name="archway"
            size={18}
            color={focused ? 'black' :'bold'}
            style={{ marginRight: wp(5) }}
          />
        );
      case 'Profile':
        return (
          <FontAwesome5
            name="user-alt"
            size={18}
            color={focused ? 'black' : 'bold'}
            style={{ marginRight: wp(5) }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      {/* ✅ Drawer Header */}
      <View
        style={{
          flexDirection: 'row',
          marginTop: wp(6),  
          alignSelf: 'center',
          gap: wp(1.2),
        }}
      >
        <Text style={{ fontSize: wp(9), fontWeight: '800', color: 'green' }}>
          C
        </Text>
        <Text
          style={{
            fontSize: wp(5),
            fontWeight: '900',
            color: 'green',
            marginTop: wp(3),
          }}
        >
          O L L E Z I O N E
        </Text>  
      </View>

      {/* ✅ Drawer Items with separator lines + icons */}
      <View style={{ flex: 1, backgroundColor: 'white', marginTop: hp(4) }}>
        {state.routes.map((route: any, index: number) => {
          const focused = state.index === index;
          return (
            <View key={route.key}>
              <TouchableOpacity
                onPress={() => navigation.navigate(route.name)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: hp(2),
                  paddingHorizontal: wp(5),
                  // alignSelf: 'center',
                  justifyContent:"space-around",
                  width:"60%"
                }}
              >
                {/* 🔥 Icon here */}
                {getIcon(route.name, focused)}
                <Text
                  style={{
                    fontSize: wp(4),
                    color: '#000000',
                    fontWeight: 'bold',
                  }}
                >
                  {route.name}
                </Text>
              </TouchableOpacity>

              {/* 🔽 Line below each screen name */}
              <View
                style={{
                  width: '55%',
                  height: 0.5,
                  backgroundColor: 'black',
                  marginLeft:wp(5.5),
                  opacity: 1.3,
                }}
              />
            </View>
          );
        })}
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerScreen() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: '#000000',
        drawerActiveBackgroundColor: 'transparent',
        drawerLabelStyle: { fontSize: 16 },
        drawerStyle: {
          width: '60%',
        },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={homeScreen}
        options={{
          headerStyle: {
            backgroundColor: 'rgba(0, 0, 0, 0.76)',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
        }}
      />
      <Drawer.Screen name="Search" component={searchScreen} options={{ headerShown: false }} />
      <Drawer.Screen
        name="artWork"
        component={artWork}
        options={{
          headerStyle: {
            backgroundColor: 'rgba(0, 0, 0, 0.76)',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
          headerTitle: 'My Collection',
        }}
      />
      <Drawer.Screen
        name="Museums"
        component={museums}
        options={{
          headerStyle: {
            backgroundColor: 'rgba(0, 0, 0, 0.76)',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerStyle: {
            backgroundColor: 'rgba(0, 0, 0, 0.76)',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
          headerTitle: "",
        }}

      />
    </Drawer.Navigator>  
  );
}
