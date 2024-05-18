//import liraries
import React, {Component, useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ToastAndroid,
  Alert,
  Platform,
} from 'react-native';
import SubmitButton from '../component/SubmitButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import AppLoader from '../component/AppLoader';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import OTPInput from '../component/OTPInput';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import {AuthContext} from '../provider/Context';
import {makeRequest} from '../api/ApiInfo';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const OTP = ({route, navigation}) => {
  const {setMainRoute} = useContext(AuthContext);
  const email = route?.params?.eMail;
  console.log('eee', email);
  const sign = route?.params?.sign;
  console.log('sign', sign);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [countdown, setCountdown] = useState(120);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    let interval;

    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prevCountdown => prevCountdown - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const formatTime = seconds => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  const submit = ({}) => {
    if (otp.length < 4) {
      setOtpError(true);
      return false;
    }

    setLoader(true);
    makeRequest('verify_otp', {email, otp}, true)
      .then(result => {
        const {Status, message} = result;
        if (Status === true) {
          if (sign === false) {
            navigation.navigate('SignIn');
          } else {
            navigation.navigate('RegisteredSuccess', {convert: false});
          }
        }
        setLoader(false);
        if (Platform.OS == 'ios') {
          alert(message);
        } else {
          ToastAndroid.showWithGravity(
            message,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
          );
        }
      })
      .catch(e => {
        ToastAndroid.showWithGravity(
          'Something went wrong! Please try again.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
        );
        setLoader(false);
      });
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground
        source={BackgroundImage_1}
        resizeMode="cover"
        style={styles.container}>
        <View
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            flex: 1,
          }}>
          <AppLoader loading={loader} />
          <AuthHeader title="Enter Digit Verification" />
          <KeyboardAwareScrollView
            style={{flex: 1}}
            keyboardShouldPersistTaps="handled">
            <Text
              style={{
                fontWeight: '500',
                fontSize: wp(6),
                alignSelf: 'center',
                letterSpacing: wp(1),
                color: '#6C3082',
                marginHorizontal: wp(5),
                marginTop: hp(6),
                marginBottom: hp(4),
                textAlign: 'center',
                textTransform: 'uppercase',
                lineHeight: hp(6),
              }}>
              Enter 4-digit {'\n'}
              <Text>Verification code</Text>
            </Text>

            <Text
              style={{
                marginHorizontal: wp(8),
                color: '#828282',
                alignSelf: 'center',
                textAlign: 'center',
                lineHeight: hp(4),
              }}>
              Code has been sent to your email. This code will expired in{' '}
              {formatTime(countdown)}
            </Text>

            <View style={styles.otpContainer}>
              <OTPInput
                code={otp}
                setCode={setOtp}
                maximumLength={4}
                setOtpError={setOtpError}
              />
            </View>

            <Text
              style={{
                color: '#D70000',
                fontSize: wp(3),
                fontWeight: '500',
                marginHorizontal: wp(5),
              }}>
              {otpError
                ? `The code that you've entered is incorrect please try again.`
                : ''}
            </Text>

            <SubmitButton
              title="Submit"
              style={{marginTop: hp(10)}}
              onPress={submit}
            />
          </KeyboardAwareScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
  },
  otpContainer: {
    height: hp(13),
    width: '72%',
    marginVertical: hp(2),
    marginHorizontal: wp(5),
    marginTop: hp(4),
    alignSelf: 'center',
    // elevation: 5
  },
});

//make this component available to the app
export default OTP;
