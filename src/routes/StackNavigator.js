import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import OnboardingScreen from '../screen/OnboardingScreen';
import SignInScreen from '../screen/SignInScreen';
import SignUPScreen from '../screen/SignUp_Option_Screen';
import UserRegistration from '../screen/UserRegistration';
import ForgetPassword from '../screen/ForgetPassword';
import OtpScreen from '../screen/OtpScreen';
import ForgetOTP from '../screen/ForgetOTP';
import CreatePassword from '../screen/CreatePassword';
import PasswordSet from '../screen/PasswordSet';
import HomeScreen from '../screen/HomeScreen';
import DirectoryScreen from '../screen/DirectoryScreen';
import EventsScreen from '../screen/EventsScreen';
import EventsDetails from '../screen/EventsDetails';
import ProfileScreen from '../screen/ProfileScreen';
import EditUserProfile from '../screen/EditUserProfile';
import PopularEvents from '../screen/PopularEvents';
import UpcomingEvents from '../screen/UpcomingEvents';
import BusinessRegistration from '../screen/BusinessRegistration';
import SettingScreen from '../screen/SettingScreen';
import DirectoryDetails from '../screen/DirectoryDetails';
import ChangeToBusinessProfile from '../screen/ChangeToBusinessProfile';
import Redeem from '../screen/Redeem';
import eeee from '../screen/eeee';

const LogoutNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUP" component={SignUPScreen} />
      <Stack.Screen name="UserRegistration" component={UserRegistration} />
      <Stack.Screen
        name="BusinessRegistration"
        component={BusinessRegistration}
      />
      <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
      <Stack.Screen name="OtpScreen" component={OtpScreen} />
      <Stack.Screen name="ForgetOTP" component={ForgetOTP} />
      <Stack.Screen name="CreatePassword" component={CreatePassword} />
      <Stack.Screen name="PasswordSet" component={PasswordSet} />
    </Stack.Navigator>
  );
};

const LoginNavigator = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Directory" component={DirectoryScreen} />
      <Stack.Screen name="Events" component={EventsScreen} />
      <Stack.Screen name="EventsDetails" component={EventsDetails} />
      <Stack.Screen name="Popular" component={PopularEvents} />
      <Stack.Screen name="Upcoming" component={UpcomingEvents} />
      <Stack.Screen name="Setting" component={SettingScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="EditUserProfile" component={EditUserProfile} />
      <Stack.Screen name="DirectoryDetails" component={DirectoryDetails} />
      <Stack.Screen name="Redeem" component={Redeem} />
      <Stack.Screen
        name="ChangeToBusinessProfile"
        component={ChangeToBusinessProfile}
      />
      <Stack.Screen name="eeee" component={eeee} />
    </Stack.Navigator>
  );
};

export {LoginNavigator, LogoutNavigator};
