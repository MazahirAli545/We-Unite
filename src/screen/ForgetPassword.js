/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TextInput,
  Image,
  TouchableOpacity,
  ToastAndroid,
  Alert,
  Platform,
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
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AppLoader from '../component/AppLoader';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const SignInScreen = ({navigation}) => {
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState({
    email: false,
  });

  const [inputs, setInputs] = useState({
    email: '',
  });

  const [email, setEmail] = useState('');

  const handleEmailChange = text => {
    setError({...error, email: false});
    setEmail(text);
  };

  const handleInputs = (key, val) => {
    setError({...error, [key]: false});
    setInputs({...inputs, [key]: val});
  };

  // const handleSent = () => {
  //   props.navigation.navigate('OtpScreen')
  // }

  const handleSent = async () => {
    if (email === '') {
      Alert.alert('Please Enter Email');
      return;
    }
    try {
      setLoader(true);
      makeRequest('forget_password', {email: email}, true)
        .then(result => {
          const {Status, message} = result;
          if (Status === true) {
            navigation.navigate('ForgetOTP', {email});
          }
          setLoader(false);
          // ToastAndroid.showWithGravity(
          //   message,
          //   ToastAndroid.LONG,
          //   ToastAndroid.BOTTOM,
          // );
        })
        .catch(e => {
          ToastAndroid.showWithGravity(
            'Something went wrong! Please try again.',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
          );
          setLoader(false);
        });
    } catch (error) {
      ToastAndroid.showWithGravity(
        'Something went wrong! Please try again.',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
      );
      setLoader(false);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground
        source={BackgroundImage_1}
        resizeMode="cover"
        style={styles.container}>
        <View
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95 )',
            flex: 1,
          }}>
          <AppLoader loading={loader} />
          <AuthHeader title="FORGOT YOUR PASSWORD" />
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            style={{flex: 1}}
            contentContainerStyle={{flex: 1}}>
            <View style={{flex: 1, justifyContent: 'center'}}>
              <Text
                style={{
                  fontSize: wp(6),
                  color: '#6C3082',
                  fontWeight: '600',
                  marginVertical: hp(2),
                  alignSelf: 'center',
                  textAlign: 'center',
                  letterSpacing: 2,
                  fontFamily: 'Poppins-Medium',
                }}>
                ENTER YOUR EMAIL
              </Text>
              <TextInput
                placeholder="EMAIL"
                placeholderTextColor="#706F6F"
                textColor="#000"
                // value={name}
                onChangeText={text => {
                  handleInputs('email', text);
                  handleEmailChange(text);
                }}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.email && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(5),
                    marginVertical: hp(2),
                  }}>
                  {MessageProvider.valid_email}
                </Text>
              )}

              <Text
                style={{
                  textAlign: 'center',
                  alignSelf: 'center',
                  marginHorizontal: wp(8),
                  fontSize: wp(3.5),
                  color: '#828282',
                  fontFamily: 'Poppins-Regular',
                }}>
                Please check your Inbox, if you are not seeing {'\n'} the email,
                please check your Junk folder.
              </Text>

              <SubmitButton
                title="SEND OTP"
                style={{marginTop: hp(20)}}
                onPress={handleSent}
              />
            </View>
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
  inputContainer: {
    alignItems: 'center',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(100),
    marginHorizontal: wp(8),
    marginVertical: hp(5),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },
});

//make this component available to the app
export default SignInScreen;
