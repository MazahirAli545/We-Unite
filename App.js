import {Platform, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import MainRoute from './src/routes/MainRoute';
// import setupNotifications from './src/firebase/setupNotifications';
import {GoogleSignin} from '@react-native-google-signin/google-signin';

const App = () => {
  const options = Platform.select({
    ios: {
      iosClientId:
        '772711667305-88s8ja1cj9jteqe2d4ud9dv9rsgf7lse.apps.googleusercontent.com',
      offlineAccess: false,
    },
    android: {
      webClientId:
        '1070318198758-imkf0e5u7ngei5c9vgfcjqi7pgmh0g1n.apps.googleusercontent.com',
      offlineAccess: false,
    },
  });

  useEffect(() => {
    GoogleSignin.configure(options);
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
