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
import NormalButton from '../component/NormalButton';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import AppLoader from '../component/AppLoader';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const CreatePassword = ({route, navigation}) => {
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(false);
  const [secure, setSecure] = useState({
    password: true,
    confirmPassword: true,
  });

  const [inputs, setInputs] = useState({
    password: '',
    confirmPassword: '',
  });

  const email = route?.params?.eMail;

  const handleInputs = (key, val) => {
    setError(false);
    setInputs({...inputs, [key]: val});
  };

  const handlePassword = () => {
    const {password, confirmPassword} = inputs;
    if (password.trim() === '' || password.length < 6) {
      setError(true);
      return false;
    }
    if (password !== confirmPassword) {
      // alert('Pasword does not match!');
      ToastAndroid.showWithGravity(
        'Both Password Is Different',
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
      );
      return false;
    }
    const params = {email: email, password: password};

    setLoader(true);
    makeRequest('change_password', params, true)
      .then(result => {
        const {Status, message} = result || {};
        if (Status === true) {
          navigation.navigate('PasswordSet');
        }

        setLoader(false);
        ToastAndroid.showWithGravity(
          message,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
        );
      })
      .catch(e => {
        setLoader(false);
        console.log('error', e);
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
          <AuthHeader title="SET NEW PASSWORD" />
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            style={{flex: 1}}
            contentContainerStyle={{flex: 1}}>
            <View style={{flex: 1, justifyContent: 'center'}}>
              <View style={{marginHorizontal: wp(8)}}>
                <View style={styles.inputContainer}>
                  <TextInput
                    secureTextEntry={secure.password}
                    placeholder="CREATE NEW PASSWORD"
                    placeholderTextColor={'#706F6F'}
                    textColor="#000"
                    style={styles.formText}
                    // value={pin}
                    // secureTextEntry={hidePassword}
                    onChangeText={text => handleInputs('password', text)}
                  />

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.touchAbleButton}
                    onPress={() =>
                      setSecure({...secure, password: !secure.password})
                    }>
                    <Image
                      source={secure.password ? ic_hide : ic_show}
                      style={[styles.buttonImage, {tintColor: '#ABB3BB'}]}
                    />
                  </TouchableOpacity>
                </View>

                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(5),
                  }}>
                  {error ? `Please Enter Minium 6 Character Password` : ''}
                </Text>

                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="CONFIRM PASSWORD"
                    placeholderTextColor={'#706F6F'}
                    textColor="#000"
                    style={styles.formText}
                    // value={pin}
                    secureTextEntry={secure.confirmPassword}
                    onChangeText={text => handleInputs('confirmPassword', text)}
                  />

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.touchAbleButton}
                    onPress={() =>
                      setSecure({
                        ...secure,
                        confirmPassword: !secure.confirmPassword,
                      })
                    }>
                    <Image
                      source={secure.confirmPassword ? ic_hide : ic_show}
                      style={[styles.buttonImage, {tintColor: '#ABB3BB'}]}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <SubmitButton
                title="SET PASSWORD"
                style={{marginTop: hp(25)}}
                onPress={handlePassword}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(100),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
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
});

//make this component available to the app
export default CreatePassword;
