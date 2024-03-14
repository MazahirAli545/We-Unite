import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import MainRoute from './src/routes/MainRoute';
// import setupNotifications from './src/firebase/setupNotifications';
import {GoogleSignin} from '@react-native-google-signin/google-signin';

const App = () => {
  
  useEffect(() => {
    GoogleSignin.configure({
    // webClientId: '1070318198758-nokfahs8njg5j39s7fp7hiihitpn7mni.apps.googleusercontent.com',
    webClientId: '1070318198758-imkf0e5u7ngei5c9vgfcjqi7pgmh0g1n.apps.googleusercontent.com',
    offlineAccess: false,
  });
  }, []);

  return (
    <SafeAreaProvider style={styles.container}>
      <NavigationContainer>
        <MainRoute />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
