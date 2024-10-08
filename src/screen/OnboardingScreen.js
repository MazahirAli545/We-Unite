//import liraries
import React, {Component, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  Platform,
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
import SkipButton from '../component/SkipButton';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AuthContext} from '../provider/Context';

// create a component
const Onboarding = props => {
  const {setMainRoute} = useContext(AuthContext);
  const handleStarted = () => {
    props.navigation.navigate('SignUP');
  };

  const handleSkip = () => {
    setMainRoute('LoginStack');
  };

  const handleSignIn = () => {
    props.navigation.navigate('SignIn');
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground
        source={OnBoarding_Image}
        resizeMode="cover"
        style={styles.container}>
        {/* {Platform.OS === 'ios' ? ( */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              alignSelf: 'flex-end',
            }}>
            <SkipButton
              title="SKIP"
              onPress={handleSkip}
              style={
                {
                  // marginTop: hp(3),
                }
              }
            />
          </View>
        {/* ) : (
          ''
        )} */}

        <LinearGradient
          colors={[
            'rgba(255, 255, 255, 0)',
            'rgba(255, 255, 255, 0)',
            'rgba(255, 255, 255, 0.5)',
            'rgba(255, 255, 255, 0.9)',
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
            {/* {Platform.OS === 'ios' ? <View><Text>hiii</Text></View>} */}
            {/* {Platform.OS === 'ios' ? <View><Text>hiii</Text></View> : ''} */}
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
            <Text
              style={{
                fontSize: wp(6),
                letterSpacing: wp(3),
                color: '#6C3082',
                fontWeight: '700',
                // marginVertical: hp(2),
                alignSelf: 'center',
                marginBottom: hp(6),
                fontFamily: 'Poppins-Medium',
              }}>
              WELCOME
            </Text>
            <Text
              style={{
                fontSize: wp(3.8),
                fontWeight: '400',
                color: '#706F6F',
                marginVertical: hp(1),
                alignSelf: 'center',
                fontStyle: 'italic',
                fontFamily: 'Poppins-LightItalic',
              }}>
              Where Networking Starts For Women.
            </Text>

            <SubmitButton
              title="GET STARTED"
              onPress={handleStarted}
              style={{
                marginTop: hp(3),
              }}
            />

            <View
              style={{
                alignSelf: 'center',
                flexDirection: 'row',
                marginTop: hp(3),
                marginVertical: hp(1),
              }}>
              <Text
                style={{
                  fontSize: wp(3),
                  color: '#706F6F',
                  fontFamily: 'Poppins-Light',
                  fontWeight: '400',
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
export default Onboarding;
