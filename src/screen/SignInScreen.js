/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TextInput,
  Image,
  TouchableOpacity,
  ToastAndroid,
  FlatList,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';

import Feather from 'react-native-vector-icons/Feather';
import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Divider} from 'react-native-paper';
import SubmitButton from '../component/SubmitButton';
import NormalButton from '../component/NormalButton';
import useHardwareBackPress from '../component/useHardwareBackPress';
import back_button from '../provider/local_Image_Provider/png/back_button.png';

import {
  GoogleSignin,
  GoogleSigninButton,
} from '@react-native-google-signin/google-signin';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import {makeRequest} from '../api/ApiInfo';
import {async_keys, storeData} from '../api/UserPreference';
import {AuthContext} from '../provider/Context';
import {isEmailAddress} from '../provider/validation_Provider/FormValidator';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import google from '../provider/local_Image_Provider/png/google.png';
import AuthHeader from '../component/AuthHeader';
import UserRegistration from './eeee';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const SignInScreen = props => {
  const {setMainRoute} = useContext(AuthContext);
  const [error, setError] = useState({
    email: false,
    password: false,
  });

  const [inputs, setInputs] = useState({
    email: '',
    password: '',
  });
  console.log('inputs', inputs);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // State to manage loading

  const handleEmailChange = text => {
    setError({...error, email: false});
    console.log(text);
    setEmail(text);
  };

  const handleInputs = (key, val) => {
    setError({...error, [key]: false});
    setInputs({...inputs, [key]: val});
  };

  const handlePasswordChange = text => {
    setError({...error, password: false});
    setPassword(text);
  };

  const [hidePassword, setHidePassword] = useState(true);

  const setPasswordVisibility = () => {
    setHidePassword(!hidePassword);
  };

  const handleForget = () => {
    props.navigation.navigate('ForgetPassword');
  };

  // const signIn = async () => {
  //   try {
  //     const isPlayService = await GoogleSignin.hasPlayServices();
  //     const usrInfo = await GoogleSignin.signIn();

  //     props.navigation.navigate('UserRegistration', {info: usrInfo.user});
  //     console.log('usrInfo', usrInfo);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleHome = async () => {
    // props.navigation.navigate('UserProfile');

    const newErrors = {};
    let foundError = false;

    for (let key in inputs) {
      if (!inputs[key]?.toString()?.trim()) {
        newErrors[key] = true;
        foundError = true;
      }
      // else if (key === 'email' && !isEmailAddress(inputs[key])) {
      //   newErrors[key] = true;
      //   foundError = true;
      // }
    }

    setError(newErrors);
    if (foundError) return; // Prevent navigation if there are errors

    try {
      // preparing params
      const params = {
        email: inputs.email,
        password: inputs.password,
      };

      console.log('PARAMS =>>>>', params);
      setLoading(true);
      // calling api

      const response = await makeRequest('login', params, true);
      console.log('thhthtMMMMMMMMMMMM', response);

      if (response) {
        const {Status, message, Token, Data} = response;
        console.log('thhtht', response);
        if (Status === true) {
          await storeData(async_keys.auth_token, Token);
          await storeData(async_keys.user_detail, Data);

          setMainRoute('LoginStack');
        }
        if (Platform.OS == 'ios') {
          // alert(message);
          (' maz');
        } else {
          ToastAndroid.showWithGravity(
            message,
            ToastAndroid.LONG,
            ToastAndroid.TOP,
          );
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };
  

  const handleBack = () => {
    props.navigation.navigate('SignUP');
    console.log('rMMMMMMMrrrrrrrr')
    setEmail('');
    setPassword('');
  };

  return loading ? (
    <View
      style={{
        marginHorizontal: wp(4),
        marginVertical: hp(2),
        justifyContent: 'center',
        alignSelf: 'center',
      }}>
      <FlatList
        data={[1, 2, 3, 4]} // Placeholder data
        showsVerticalScrollIndicator={false}
        style={{marginVertical: hp(8)}}
        renderItem={() => (
          <View style={{marginVertical: hp(2)}}>
            <ShimmerPlaceHolder
              LinearGradient={LinearGradient}
              style={{
                height: hp(7),
                width: wp(90),
                marginBottom: hp(1),
                borderRadius: wp(4),
              }}
              autoRun={true}
              visible={false}
            />
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
      />

      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: '50%',
          height: hp(10),
          marginVertical: hp(3),
          alignSelf: 'center',
          borderRadius: wp(100),
        }}
        autoRun={true}
        visible={false}
      />
    </View>
  ) : (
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
          <View
            style={{
              paddingHorizontal: wp(7),
              marginTop: hp(4),
            }}>
            <View style={styles.homeContainer}>
              <TouchableOpacity onPress={handleBack}>
                <Image
                  source={back_button}
                  style={[
                    styles.backIconContainer,
                    {height: hp(2.7), aspectRatio: 1 / 1},
                  ]}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontWeight: '500',
                  color: '#6C3082',
                  fontSize: wp(4.5),
                  textTransform: 'uppercase',
                  marginLeft: wp(30),
                }}>
                Sign In
              </Text>
            </View>
          </View>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            style={{flex: 1}}
            contentContainerStyle={{flexGrow: 1, paddingBottom: hp(2)}}>
            <View style={{flex: 1}}>
              <Text
                style={{
                  color: '#6C3082',
                  textAlign: 'center',
                  fontSize: wp(6),
                  fontFamily: 'Lobster-Regular',
                  // fontFamily: 'Poppins-Italic',
                }}>
                So glad you’re back, Habibti!
              </Text>

              <Text
                style={{
                  fontSize: wp(3.7),
                  fontWeight: '400',
                  color: '#706F6F',
                  marginTop: hp(2),
                  alignSelf: 'center',
                  textAlign: 'center',
                  fontStyle: 'italic',
                  fontFamily: 'Poppins-Italic',
                }}>
                Enhance your search experience by remaining {'\n'} signed in to
                your account
              </Text>

              <View style={{marginHorizontal: wp(8)}}>
                <TextInput
                  placeholder="EMAIL"
                  placeholderTextColor="#706F6F"
                  textColor="#000"
                  value={email}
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
                      marginHorizontal: wp(8),
                    }}>
                    {MessageProvider.valid_email}
                  </Text>
                )}

                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="PASSWORD"
                    placeholderTextColor={'#706F6F'}
                    textColor="#000"
                    style={styles.formText}
                    value={password}
                    secureTextEntry={hidePassword}
                    onChangeText={text => {
                      handleInputs('password', text);
                      handlePasswordChange(text);
                    }}
                  />

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.touchAbleButton}
                    onPress={setPasswordVisibility}>
                    <Image
                      source={hidePassword ? ic_hide : ic_show}
                      style={[styles.buttonImage, {tintColor: '#ABB3BB'}]}
                    />
                  </TouchableOpacity>
                </View>
                {error.password && (
                  <Text
                    style={{
                      color: '#D70000',
                      fontSize: wp(3),
                      fontWeight: '500',
                      top: 5,
                      marginHorizontal: wp(8),
                    }}>
                    {MessageProvider.password}
                  </Text>
                )}

                <TouchableOpacity onPress={handleForget}>
                  <Text
                    style={{
                      color: '#D70000',
                      fontSize: wp(4),
                      fontWeight: '500',
                      alignSelf: 'flex-end',
                      marginTop: hp(2),
                      fontFamily: 'Poppins-Regular',
                    }}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </View>

              <SubmitButton
                title="SIGN IN"
                style={{marginTop: hp(4)}}
                onPress={handleHome}
                
              />

              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginHorizontal: wp(8),
                  marginVertical: hp(2),
                  marginTop: hp(4),
                }}>
                {/* <View style={styles.verticalLine} />
                <Text style={{color: '#ABB3BB'}}>Or</Text>
                <View style={styles.verticalLine} /> */}
              </View>

              {/* <NormalButton title="CONTINUE WITH GOOGLE" /> */}

              {/* <View
                // onPress={signIn}
                style={[
                  {
                    paddingVertical: hp(2.5),
                    borderColor: '#D0D0D0',
                    borderWidth: 1,
                    borderRadius: wp(100),
                    marginHorizontal: hp(5),
                    marginTop: hp(2),
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                  },
                ]}>
                <Image
                  source={google}
                  style={{height: hp(3), width: hp(3), marginRight: wp(4)}}
                />
                <Text
                  style={[
                    {
                      alignSelf: 'center',
                      justifyContent: 'center',
                      color: '#000',
                      textTransform: 'uppercase',
                    },
                  ]}>
                  CONTINUE WITH GOOGLE
                </Text>
              </View> */}

              {/* <View style={{alignSelf: 'center'}}>
              <GoogleSigninButton
                style={{width: wp(80), height: 48}}
                size={GoogleSigninButton.Size.Wide}
                color={GoogleSigninButton.Color.Dark}
                onPress={signIn}
              />
            </View> */}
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
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(100),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },
  formText: {
    paddingVertical: hp(2),
    fontSize: wp(3.5),
    flex: 1,
    color: '#000',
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
  homeContainer: {
    width: '100%',
    // borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(8),
  },
});

//make this component available to the app
export default SignInScreen;
