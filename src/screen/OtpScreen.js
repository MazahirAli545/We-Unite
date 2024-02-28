//import liraries
import React, {Component, useContext, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ImageBackground} from 'react-native';
import SubmitButton from '../component/SubmitButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import OTPInput from '../component/OTPInput';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import { AuthContext } from '../provider/Context';

// create a component
const OTP = ({route}) => {
  const {setMainRoute} = useContext(AuthContext);
  const [email, setEmail] =useState(route?.params?.eMail)
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [countdown, setCountdown] = useState(120);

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

  const handlePassword = () => {
    setMainRoute('LoginStack');
    // props.navigation.navigate('LoginNavigator');
  };

  return (
    // <View style={styles.container}>
    //   <AuthHeader title="Enter Digit Verification" />

    //   <KeyboardAwareScrollView
    //     style={{flex: 1}}
    //     keyboardShouldPersistTaps="handled">
    //     {/* <View style={{alignItems: 'center'}}>
    //       <OtpScreenImage />
    //     </View> */}

    //     <Text
    //       style={{
    //         fontWeight: '500',
    //         fontSize: wp(6),
    //         alignSelf: 'center',
    //         letterSpacing: wp(1),
    //         color: '#6C3082',
    //         marginHorizontal: wp(5),
    //         marginTop: hp(6),
    //         marginBottom: hp(4),
    //         textAlign: 'center',
    //         textTransform: 'uppercase',
    //         lineHeight: hp(6)
    //       }}>
    //       Enter 4-digit {'\n'}
    //       <Text>Verification code</Text>
    //     </Text>

    //     <Text
    //       style={{
    //         marginHorizontal: wp(8),
    //         color: '#828282',
    //         alignSelf: 'center',
    //         textAlign: 'center',
    //         lineHeight: hp(4),
    //       }}>
    //       Code send to your email. This code will expired in{' '}
    //       {formatTime(countdown)}
    //     </Text>

    //     <View style={styles.otpContainer}>
    //       <OTPInput
    //         code={otp}
    //         setCode={setOtp}
    //         maximumLength={4}
    //         setOtpError={setOtpError}
    //       />
    //     </View>

    //     <Text
    //       style={{
    //         color: '#D70000',
    //         fontSize: wp(3),
    //         fontWeight: '500',
    //         marginHorizontal: wp(5),
    //       }}>
    //       {otpError ? `The code that you've entered is incorrect please try again.` : ''}
    //     </Text>

    //     {/* <SubmitButton
    //       onPress={submit}
    //       title="Verify"
    //       style={{
    //         marginTop: hp(5),
    //         marginBottom: hp(3),
    //         marginHorizontal: wp(5),
    //       }}
    //     /> */}

    //     {/* {countdown > 0 ? (
    //       <Text
    //         style={{
    //           alignSelf: 'center',
    //           marginHorizontal: wp(5),
    //           color: 'red',
    //           fontWeight: '600',
    //           fontSize: wp(4),
    //         }}>
    //         {formatTime(countdown)}
    //       </Text>
    //     ) : null} */}

    //     {/* {countdown === 0 && (
    //       <TouchableOpacity onPress={handleResend}>
    //         <Text
    //           style={{
    //             alignSelf: 'center',
    //             color: '#000',
    //             fontWeight: '600',
    //             fontSize: wp(4),
    //           }}>
    //           Resend OTP
    //         </Text>
    //       </TouchableOpacity>
    //     )} */}

    //     <SubmitButton
    //       title="Submit"
    //       style={{marginTop: hp(10)}}
    //       onPress={handlePassword}
    //     />
    //   </KeyboardAwareScrollView>
    // </View>

    <ImageBackground
      source={BackgroundImage_1}
      resizeMode="cover"
      style={styles.container}>
      <View
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          flex: 1,
        }}>
        <AuthHeader title="Enter Digit Verification" />
        <KeyboardAwareScrollView
          style={{flex: 1}}
          keyboardShouldPersistTaps="handled">
          {/* <View style={{alignItems: 'center'}}>
          <OtpScreenImage />
        </View> */}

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
            Code send to your email. This code will expired in{' '}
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
            onPress={handlePassword}
          />
        </KeyboardAwareScrollView>
      </View>
    </ImageBackground>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
  },
  otpContainer: {
    height: hp(16),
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
