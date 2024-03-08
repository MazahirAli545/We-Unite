import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LoginNavigator, LogoutNavigator} from './StackNavigator';
import SplashScreen from '../screen/SplashScreen';
import {AuthContext, CountryContext, CategoryContext} from '../provider/Context';

const Stack = createNativeStackNavigator();

const MainRoute = () => {
  const [mainRoute, setMainRoute] = useState('SplashScreen');
  const [homeData, setHomeData] = useState({});
  const [selectedCountry, setSelectedCountry] = useState({});
  const [selectedCategory, setSelectedCategory] = useState({});

  return (
    <AuthContext.Provider
      value={{mainRoute, setMainRoute, homeData, setHomeData}}>
      <CountryContext.Provider value={{selectedCountry, setSelectedCountry}}>
      <CategoryContext.Provider value={{selectedCategory, setSelectedCategory}}>
        <Stack.Navigator
          initialRouteName="SplashScreen"
          screenOptions={{headerShown: false}}>
          {mainRoute === 'SplashScreen' ? (
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
          ) : mainRoute === 'LogoutStack' ? (
            <Stack.Screen name="LogoutStack" component={LogoutNavigator} />
          ) : (
            <Stack.Screen name="LoginStack" component={LoginNavigator} />
          )}
        </Stack.Navigator>
      </CategoryContext.Provider>
      </CountryContext.Provider>
    </AuthContext.Provider>
  );
};

export default MainRoute;

const styles = StyleSheet.create({});
