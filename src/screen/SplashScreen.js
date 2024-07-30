//import liraries
import React, {Component, useContext, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

//images
import OnBoarding_Image from '../provider/local_Image_Provider/png/OnBoarding_Image.png';
import logo from '../provider/local_Image_Provider/png/logo.png';

import SubmitButton from '../component/SubmitButton';
import {AuthContext} from '../provider/Context';
import {async_keys, getData} from '../api/UserPreference';

// create a component
const SplashScreen = () => {
  const {setMainRoute} = useContext(AuthContext);

  useEffect(() => {
    const timeOutID = setTimeout(async () => authCheck(), 1000);

    return () => clearTimeout(timeOutID);
  }, []);

  // setMainRoute('LogoutStack');

  const authCheck = async () => {
    const auth_token = await getData(async_keys.auth_token);

    if (auth_token) {
      setMainRoute('LoginStack');
    } else {
      setMainRoute('LogoutStack');
    }

    // setMainRoute(auth_token ? 'Home' : '');
  };

  return (
    <ImageBackground
      source={OnBoarding_Image}
      resizeMode="cover"
      style={styles.container}>
      <LinearGradient
        colors={[
          'rgba(255, 255, 255, 0.5)',
          'rgba(255, 255, 255, 0.5)',
          'rgba(255, 255, 255, 0.5)',
          'rgba(255, 255, 255, 0.6)',
          'rgba(255, 255, 255, 0.6)',
          'rgba(255, 255, 255, 0.5)',
          'rgba(255, 255, 255, 0.5)',
          'rgba(255, 255, 255, 0.5)',
        ]}
        style={{
          height: '100%',
          justifyContent: 'center',
        }}>
        <Image
          source={logo}
          resizeMode="contain"
          style={{
            height: hp(20),
            aspectRatio: 1.3 / 1,
            //   marginVertical: hp(1),
            alignSelf: 'center',
          }}
        />
      </LinearGradient>
    </ImageBackground>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    flexDirection: 'column-reverse',
  },
});

//make this component available to the app
export default SplashScreen;
