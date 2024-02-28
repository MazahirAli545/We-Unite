//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

import Feather from 'react-native-vector-icons/Feather';
import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Divider} from 'react-native-paper';
import SubmitButton from '../component/SubmitButton';
import AuthHeader from '../component/AuthHeader';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import Email from '../provider/local_Image_Provider/png/Email.png';

// create a component
const SignInScreen = props => {
  const [countdown, setCountdown] = useState(30);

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

  const handleCreatePassword = () => {
    props.navigation.navigate('CreatePassword')
  }

  return (
    <ImageBackground
      source={BackgroundImage_1}
      resizeMode="cover"
      style={styles.container}>
      <View
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95 )',
          justifyContent: 'center',
          flex: 1,
        }}>
        <Image
          source={Email}
          resizeMode="center"
          style={{height: hp(20), aspectRatio: 1 / 1, alignSelf: 'center'}}
        />
        <Text
          style={{
            textAlign: 'center',
            alignSelf: 'center',
            marginHorizontal: wp(8),
            marginVertical: hp(2),
            fontSize: wp(3.5),
            color: '#828282',
          }}>
          Password reset link has been sent to your email xyz@google.com .{'\n'}{' '}
          {'\n'}
          <Text>If not receive, please check your junk folder.</Text>
        </Text>

        <View style={{marginTop: hp(20)}}>
          {countdown > 0 ? (
            <Text
              style={{
                color: '#D60B52',
                fontSize: wp(4),
                alignSelf: 'center',
                marginVertical: hp(1),
              }}>
              Resend in{' '}
              <Text
                style={{
                  color: '#979797',
                  fontWeight: '600',
                  // fontSize: wp(4),
                }}>
                {formatTime(countdown)} sec.
              </Text>
            </Text>
          ) : null}

          {countdown === 0 && (
            <SubmitButton title="SEND RESEt LINK" style={{marginTop: hp(2)}} onPress={handleCreatePassword} />
          )}
        </View>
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
  inputContainer: {
    alignItems: 'center',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(100),
    marginHorizontal: wp(8),
    marginVertical: hp(5),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
  },
  formText: {
    paddingVertical: hp(2),
    fontSize: wp(3.5),
    flex: 1,
  },
  buttonImage: {
    resizeMode: 'contain',
    height: hp(3.5),
    aspectRatio: 1 / 1,
  },
  verticalLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E1E1E1',
    marginHorizontal: wp(2),
  },
});

//make this component available to the app
export default SignInScreen;
