import React from 'react';
import { DrawerActions, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import splashScreen from '../../screens/splashScreen';
import onBoarding from '../../screens/onBoarding';
import loginScreen from '../../screens/loginScreen';
import homeScreen from '../../screens/homeScreen';
import signUpScreen from '../../screens/signUpScreen';
import forgotPassword from '../../screens/forgotPassword';
import DrawerScreen from '../../screens/DrawerScreen';
import faqsScreen from '../../screens/faqsScreen';
import aboutScreen from '../../screens/aboutScreen';
import followersScreen from '../../screens/followersScreen';
import followingScreen from '../../screens/followingScreen';
import listsScreen from '../../screens/listsScreen';
import visitsScreen from '../../screens/visitsScreen';
import NewArtwork from '../../screens/NewArtwork';
import loginScrreen from '../../screens/loginScrreen';
import login2 from '../../screens/login2';
import signUp from '../../screens/signUp';
import disTouuchable from '../../screens/disTouuchable';
import newList from '../../screens/newList';
import testerScreen from '../../screens/testerScreen';
import museumVisits from '../../screens/museumVisits';
import newArtworkScreen from '../../screens/newArtworkScreen';
import newSearchList from '../../screens/newSearchList';
import forgotPassworrd from '../../screens/forgotPassworrd';

const Stack = createStackNavigator();

export default function MainStack(){
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="splashScreen" component={splashScreen} />
        <Stack.Screen name='onBoarding' component={onBoarding}/>  
        <Stack.Screen name='loginScreen' component={loginScreen}/>
        <Stack.Screen name='homeScreen' component={homeScreen}/>
        <Stack.Screen name='signUpScreen' component={signUpScreen}/>
        <Stack.Screen name='forgotPassword' component={forgotPassword}/>
        <Stack.Screen name='DrawerScreen' component={DrawerScreen}/>
        <Stack.Screen name='faqsScreen' component={faqsScreen}/>
        <Stack.Screen name='aboutScreen' component={aboutScreen}/>
        <Stack.Screen name='followersScreen' component={followersScreen}/>
        <Stack.Screen name='followingScreen' component={followingScreen}/>
        <Stack.Screen name='listsScreen' component={listsScreen}/>
        <Stack.Screen name='visitsScreen' component={visitsScreen}/>
        <Stack.Screen name='NewArtwork' component={NewArtwork}/>
        <Stack.Screen name='loginScrreen' component={loginScrreen}/>
        <Stack.Screen name='login2' component={login2}/>
        <Stack.Screen name='signUp' component={signUp}/>
        <Stack.Screen name='forgotPassworrd' component={forgotPassworrd}/>
        <Stack.Screen name='disTouuchable' component={disTouuchable}/>
        <Stack.Screen name='newList' component={newList}/>
        <Stack.Screen name='testerScreen' component={testerScreen}/>
        <Stack.Screen name='museumVisits' component={museumVisits}/>
        <Stack.Screen name='newArtworkScreen' component={newArtworkScreen}/>
        <Stack.Screen name='newSearchList' component={newSearchList}/>


   



















      </Stack.Navigator>           
    </NavigationContainer>
  );
}
