//import liraries
import React, {Component} from 'react';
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
import SignUp_Image from '../provider/local_Image_Provider/png/SignUp_Image.png';
import Design from '../provider/local_Image_Provider/png/Design.png';

import SubmitButton from '../component/SubmitButton';
import NormalButton from '../component/NormalButton';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const SignUpScreen = props => {
  const handledUser = () => {
    props.navigation.navigate('UserRegistration');
  };

  const handledBusiness = () => {
    props.navigation.navigate('BusinessRegistration');
  };

  const handleSignIn = () => {
    props.navigation.navigate('SignIn');
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground
        source={SignUp_Image}
        resizeMode="cover"
        style={styles.container}>
        <LinearGradient
          colors={[
            'rgba(255, 255, 255, 0)',
            'rgba(255, 255, 255, 0)',
            'rgba(255, 255, 255, 0)',
            'rgba(255, 255, 255, 0.5)',
            'rgba(255, 255, 255, 0.9)',
            'rgba(255, 255, 255, 0.9)',
            'rgba(255, 255, 255, 0.9)',
            'rgba(255, 255, 255, 0.9)',
          ]}
          style={{
            height: '90%',
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              // alignItems: 'center',
              // justifyContent: 'center',
              marginTop: hp(25),
              // flexDirection: 'column',
            }}>
            <Text
              style={{
                fontSize: wp(5),
                color: '#6C3082',
                fontWeight: '700',
                fontFamily: 'Poppins-Medium',
                alignSelf: 'center',
                letterSpacing: 1,
              }}>
              WHAT TYPE OF USER ARE YOU?
            </Text>

            <Image
              source={Design}
              resizeMode="contain"
              style={{
                width: wp(50),
                alignSelf: 'center',
              }}
            />

            <Text
              style={{
                fontSize: wp(3.8),
                fontWeight: '400',
                color: '#706F6F',
                //   marginVertical: hp(1),
                alignSelf: 'center',
                textAlign: 'center',
                fontStyle: 'italic',
                fontFamily: 'Poppins-LightItalic',
              }}>
              If you own a business, kindly sign in {'\n'} as the business
              owner.
            </Text>

            <NormalButton
              title="personal user"
              titleStyle={{color: '#6C3082'}}
              onPress={handledUser}
              style={{
                marginTop: hp(3),
              }}
            />

            <NormalButton
              title="Business owner"
              titleStyle={{color: '#D60B52'}}
              onPress={handledBusiness}
            />

            <View
              style={{
                alignSelf: 'center',
                flexDirection: 'row',
                marginVertical: hp(1),
              }}>
              <Text
                style={{
                  fontSize: wp(3),
                  color: '#706F6F',
                  fontFamily: 'Poppins-Light',
                }}>
                Already have an account?
              </Text>
              <TouchableOpacity
                style={{marginLeft: wp(1)}}
                onPress={handleSignIn}>
                <Text
                  style={{
                    color: '#D60B52',
                    fontSize: wp(3),
                    fontWeight: '700',
                    fontFamily: 'Poppins-Medium',
                  }}>
                  SIGN IN
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </SafeAreaView>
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
export default SignUpScreen;
