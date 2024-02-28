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

// create a component
const CreatePassword = props => {
  const [error, setError] = useState({
    email: false,
    password: false,
  });

  const [inputs, setInputs] = useState({
    email: '',
    password: '',
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailChange = text => {
    setError({...error, email: false});
    setEmail(text);
  };

  const handleInputs = (key, val) => {
    setError({...error, [key]: false});
    setInputs({...inputs, [key]: val});
  };

  const [hidePassword, setHidePassword] = useState(true);

  const setPasswordVisibility = () => {
    setHidePassword(!hidePassword);
  };

  const handlePassword = () => {
    props.navigation.navigate('PasswordSet');
  };

  return (
    <ImageBackground
      source={BackgroundImage_1}
      resizeMode="cover"
      style={styles.container}>
      <View
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          flex: 1,
        }}>
            <AuthHeader title="SET PASSWORD" />
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          style={{flex: 1}}
          contentContainerStyle={{flex: 1}}>
          <View style={{flex: 1, justifyContent: 'center'}}>

            <View style={{marginHorizontal: wp(8),}}>
              
              <View style={styles.inputContainer}>
                <TextInput
                  placeholder="CREATE NEW PASSWORD"
                  placeholderTextColor={'#706F6F'}
                  textColor="#000"
                  style={styles.formText}
                  // value={pin}
                  secureTextEntry={hidePassword}
                  // maxLength={4}
                  // onChangeText={handlePinChange}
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

              <View style={styles.inputContainer}>
                <TextInput
                  placeholder="CONFIRM PASSWORD"
                  placeholderTextColor={'#706F6F'}
                  textColor="#000"
                  style={styles.formText}
                  // value={pin}
                  secureTextEntry={hidePassword}
                  // maxLength={4}
                  // onChangeText={handlePinChange}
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
            </View>

            <SubmitButton title="SET PASSWORD" style={{marginTop: hp(25)}} onPress={handlePassword} />

          </View>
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
