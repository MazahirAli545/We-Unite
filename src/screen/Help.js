/* eslint-disable react-native/no-inline-styles */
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
  ScrollView,
  Alert,
  ToastAndroid,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import RNFetchBlob from 'rn-fetch-blob';
import {RNCamera} from 'react-native-camera';
import {useCamera} from 'react-native-camera-hooks';
import ImageResizer from 'react-native-image-resizer';
import Modal from 'react-native-modal';

import Feather from 'react-native-vector-icons/Feather';
import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Divider} from 'react-native-paper';
import SubmitButton from '../component/SubmitButton';
import NormalButton from '../component/NormalButton';
import Entypo from 'react-native-vector-icons/Entypo';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

//images
import BackgroundImage_2 from '../provider/local_Image_Provider/png/BackgroundImage_2.png';
import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AuthHeader from '../component/AuthHeader';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {isEmailAddress} from '../provider/validation_Provider/FormValidator';
import {makeRequest} from '../api/ApiInfo';
import {async_keys, storeData} from '../api/UserPreference';
import AppLoader from '../component/AppLoader';
import {FlatList} from 'react-native';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import uploadIcon from '../provider/local_Image_Provider/png/uploadIcon.png';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ActivityIndicator} from 'react-native';
import Design from '../provider/local_Image_Provider/png/Design.png';

// create a component
const Help = props => {
  const [error, setError] = useState({
    name: false,
    lastName: false,
    email: false,
    number: false,
    password: false,
    profile: false,
  });

  const [inputs, setInputs] = useState({
    name: props.route?.params?.info?.givenName || '',
    lastName: props.route?.params?.info?.familyName || '',
    email: props.route?.params?.info?.email || '',
    number: '',
    password: '',
    profile: null,
  });

  const [loading, setLoading] = useState(false); // State to manage loading

  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [password, setPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [{cameraRef}, {takePicture}] = useCamera(null);
  const [apiLoader, setApiLoader] = useState(false); // State to manage loading

  const userInfo = props.route?.params?.info;

  const handleNameChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z\s]/g, '');
    setError({...error, name: false});
    setName(sanitizedText);
  };

  const handleLastChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z\s]/g, '');
    setError({...error, lastName: false});
    setLastName(sanitizedText);
  };

  const handleEmailChange = text => {
    setError({...error, email: false});
    setEmail(text);
  };

  const handleMobileChange = text => {
    setError({...error, number: false});
    setNumber(text.replace(/[^0-9]/g, ''));
  };

  const handlePasswordChange = text => {
    setError({...error, password: false});
    setPassword(text);
  };

  const handleInputs = (key, val) => {
    setError({...error, [key]: false});
    setInputs({...inputs, [key]: val});
  };

  const [hidePassword, setHidePassword] = useState(true);

  const setPasswordVisibility = () => {
    setHidePassword(!hidePassword);
  };

  // Image Upload Functionality
  const handleCombinedUpload = () => {
    setModalVisible(true);
  };

  // Camera Modal Functions
  const handleShowCamera = () => {
    setModalVisible(false);
    setShowCamera(true);
  };

  const handleProfilePicFileUpload = async () => {
    launchImageLibrary({mediaType: 'photo'}, async response => {
      if (!response.didCancel && !response.error) {
        const newWidth = 500;
        const newHeight = 500;

        const resizedImageURI = await ImageResizer.createResizedImage(
          response.assets[0].uri,
          newWidth,
          newHeight,
          'JPEG',
          100,
        );

        setShowCamera(false);
        setModalVisible(false);
        setProfilePicture({
          name: response.assets[0].fileName,
          type: 'image/jpeg',
          uri: resizedImageURI.uri,
        });
        setInputs({
          ...inputs,
          profile: {
            name: resizedImageURI.name,
            type: 'image/jpeg',
            uri: resizedImageURI.uri,
          },
        });
        setError({...error, profile: false});
      }
    });
  };

  const handleProfileCameraUpload = async () => {
    try {
      // const {uri} = await takePicture(options);
      const options = {quality: 0.5, base64: false};

      const data = await takePicture(options);

      const newWidth = 500;
      const newHeight = 500;

      const resizedImageURI = await ImageResizer.createResizedImage(
        data.uri,
        newWidth,
        newHeight,
        'JPEG',
        100,
      );

      setShowCamera(false);
      setModalVisible(false);
      setProfilePicture({
        name: resizedImageURI.name,
        type: 'image/jpeg',
        uri: resizedImageURI.uri,
      });
      setInputs({
        ...inputs,
        profile: {
          name: resizedImageURI.name,
          type: 'image/jpeg',
          uri: resizedImageURI.uri,
        },
      });
      setError({...error, profile: false});
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 2000); // Change the delay time according to your needs
  // }, []);

  const handleSignIn = () => {
    props.navigation.navigate('SignIn');
  };

  const handleTerm = () => {
    props.navigation.navigate('Terms');
  };

  const handlePrivacy = () => {
    props.navigation.navigate('PrivacyPolicy');
  };

  const handleSubmit = () => {
    const newErrors = {};
    let foundError = false;

    for (let key in inputs) {
      if (!inputs[key]?.toString()?.trim()) {
        newErrors[key] = true;
        foundError = true;
      } else if (key === 'password') {
        if (inputs[key].length < 6) {
          newErrors[key] = true;
          foundError = true;
        }
      } else if (key === 'number') {
        if (inputs[key].length < 9) {
          newErrors[key] = true;
          foundError = true;
        }
      }
    }

    setError(newErrors);
    if (foundError) return; // Prevent navigation if there are errors

    // preparing params
    const params = {
      name: inputs.name,
      last_name: inputs.lastName,
      email: inputs.email,
      mobile: inputs.number,
      password: inputs.password,
      profile: profilePicture,
    };

    setApiLoader(true);
    makeRequest('user_register', params, true)
      .then(async result => {
        console.log('res', result);
        if (result) {
          if (Platform.OS == 'ios') {
            alert(result?.message);
          } else {
            ToastAndroid.showWithGravity(
              result?.message,
              ToastAndroid.LONG,
              ToastAndroid.TOP,
            );
          }
          if (result?.Status === true) {
            props.navigation.navigate('OtpScreen', {
              eMail: inputs?.email,
              sign: false,
            });
          }
        }
        setApiLoader(false);
      })
      .catch(e => {
        if (Platform.OS == 'ios') {
          alert('Something went wrong! Please try again.');
        } else {
          ToastAndroid.showWithGravity(
            'Something went wrong! Please try again.',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
          );
        }
        setApiLoader(false);
      });
  };

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
      <ShimmerPlaceHolder
        LinearGradient={LinearGradient}
        style={{
          width: '100%',
          height: hp(5),
          marginBottom: hp(5),
          alignSelf: 'center',
        }}
        autoRun={true}
        visible={false}
      />
      {/* Shimmer effect for WE ARE WeUNITE */}
      {/* <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={{
          aspectRatio: 1 / 1,
          height: hp(20),
          borderRadius: wp(100),
          marginBottom: hp(2),
          alignSelf: 'center',
        }}
        autoRun={true}
        visible={false}
      /> */}
      {/* Shimmer effect for post */}
      <FlatList
        data={[1, 2, 3, 4]} // Placeholder data
        showsVerticalScrollIndicator={false}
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
          height: hp(8),
          marginVertical: hp(4),
          alignSelf: 'center',
          // borderRadius: wp(100),
        }}
        autoRun={true}
        visible={false}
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
        source={BackgroundImage_2}
        resizeMode="cover"
        style={styles.container}>
        <View style={{backgroundColor: 'rgba(255, 255, 255, 0.95)'}}>
          <AuthHeader title="HOW CAN WE HELP YOU?" />

         
        </View>
        <AppLoader loading={apiLoader} />
        <ScrollView>
          <View style={{flex: 1, justifyContent: 'center', marginTop: hp(3)}}>
          <Text
          style={{
            fontFamily: 'Poppins-Italic',
            fontSize: hp(1.4),
            textAlign: 'center',
            color: '#706F6F',
            alignSelf: 'center',
          }}>
          At WeUnite, your voice matters to us. We are always striving to{'\n'}
          improve and create the best experience for our community. If you{'\n'}
          have any suggestions, questions, or concerns, please don't{'\n'}
          hesitate to share them with us.{'\n'}
          Your insights help us grow and ensure that we’re meeting your{'\n'}
          needs. Whether it's a new feature idea, a question about how{'\n'}
          something works, or a concern you’d like us to address, we’re{'\n'}
          here to listen.
        </Text>

        <Text
          style={{
            alignSelf: 'center',
            marginTop: hp(3),
            color: '#D60B52',
            fontFamily: 'Lobster-Regular',
            fontSize: hp(3),
          }}>
          Have Concerns? Talk to us!
        </Text>

        <Image
        source={Design}
        resizeMode="contain"
        style={{
          marginTop: hp(1),
          height: hp(2.5),
          aspectRatio: 7.5 / 1,
          alignSelf: 'center',
        //   tintColor: title === 'Profile' ? '#fff' : null,
        }}
      />
           <TextInput
              placeholder="FIRST NAME"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={name}
              onChangeText={text => {
                handleInputs('name', text);
                handleNameChange(text);
              }} 
              style={Platform.select({
                ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                android: styles.inputContainer,
              })}
            />
            {error?.name && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(8),
                }}>
                {MessageProvider.empty_name}
              </Text>
            )}
            {/* <TextInput
              placeholder="LAST NAME"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={lastName}
              onChangeText={text => {
                handleInputs('lastName', text);
                handleLastChange(text);
              }}
              style={Platform.select({
                ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                android: styles.inputContainer,
              })}
            />
            {error?.lastName && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(8),
                }}>
                {MessageProvider.empty_last}
              </Text>
            )} */}

            <TextInput
              placeholder="EMAIL"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={inputs.email}
              onChangeText={text => {
                handleInputs('email', text);
                handleEmailChange(text);
              }}
              style={Platform.select({
                ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                android: styles.inputContainer,
              })}
            />
            {error?.email && (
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

            <TextInput
              placeholder="MOBILE NUMBER"
              placeholderTextColor="#706F6F"
              textColor="#000"
              keyboardType="number-pad"
              maxLength={13}
              value={number}
              onChangeText={text => {
                handleInputs('number', text);
                handleMobileChange(text);
              }}
              style={Platform.select({
                ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                android: styles.inputContainer,
              })}
            />
            {error?.number && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(8),
                }}>
                {MessageProvider.number}
              </Text>
            )}

            <View
              style={Platform.select({
                ios: [styles.inputContainer1, {paddingVertical: hp(1)}],
                android: styles.inputContainer1,
              })}>
              <TextInput
              multiline={true}
                placeholder="YOUR QUESTIONS/ SUGGESTIONS HERE"
                placeholderTextColor={'#706F6F'}
                textColor="#000"
                style={styles.formText}
                value={password}
                // secureTextEntry={hidePassword}
                onChangeText={text => {
                  handleInputs('password', text);
                  handlePasswordChange(text);
                }}
              />
            
            </View>
            {error?.password && (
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

           

          

          

            <SubmitButton
              title="SUBMIT"
              style={{marginVertical : hp(4), }}
              onPress={handleSubmit}
            />

          
          </View>

      
        </ScrollView>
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
    marginHorizontal: wp(8),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },
  inputContainer1: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingLeft: wp(2),
    justifyContent: 'space-between',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    borderRadius: wp(5),
    marginHorizontal: wp(8),
    
    marginTop: hp(2),
    // paddingHorizontal: wp(5),
    height: hp(25),
    fontSize: wp(3.5),
    color: '#000',
  },
  formText: {
    // paddingVertical: hp(2),
    fontSize: wp(3.5),
    // width: wp(88),
    // borderWidth: wp(2),
    // width: wp(60),
    // height: hp(50),
    // flex: 1,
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
  modalContainer: {
    // flex: 1
    // justifyContent: 'flex-end',
  },
  modalContent: {
    // backgroundColor: '#23416e',
    // borderTopLeftRadius: 10,
    // borderTopRightRadius: 10,
    // padding: 20,
    top: hp(40),
    width: '100%',
  },
  option: {
    padding: 10,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

// Modal Style
const modal = StyleSheet.create({
  modalContainer: {
    backgroundColor: '#303030',
    maxHeight: 700,
    borderRadius: wp(2),
    top: hp(5),
  },
  cancelContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    margin: wp(2),
    width: wp(7),
    height: hp(4),
    marginTop: hp(2),
  },
  outlineContainer: {},
  takeSelfieText: {
    fontSize: wp(3.8),
    fontFamily: 'Roboto-Bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: hp(10),
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cameraContainer: {
    height: hp(40),
    // flex: 1,
    // width: wp(20),
    // alignItems: 'center',
    justifyContent: 'center',
    // borderWidth: 1,
    // marginHorizontal: wp(4),
    // marginVertical: hp(2),
    marginHorizontal: wp(10),
    // paddingVertical: hp(10),
  },
  preview: {
    // flex: 1,
    height: hp(47),
    // width: wp(40),
    // justifyContent: 'center',
    // alignItems: 'center',
    // justifyContent: 'flex-end',
    // alignItems: 'center',
    marginHorizontal: wp(4),
    // marginVertical: hp(2),
  },
  captureButton: {
    width: 70,
    height: 70,
    borderWidth: 3,
    borderColor: '#fff',
    borderRadius: wp(100),
    alignSelf: 'center',
    marginVertical: hp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  insideCaptureButton: {
    width: 65,
    height: 65,
    borderRadius: wp(100),
    backgroundColor: '#4f4f4f',
  },
  captureContainer: {
    alignSelf: 'center',
    height: hp(40),
    width: wp(78),
    // backgroundColor: '#fff',
    padding: wp(2),

    alignItems: 'center',
    justifyContent: 'center',
    // paddingBottom: hp(30),
  },
  imageStyle: {
    height: hp(47),
    // width: wp(80),
    aspectRatio: 3 / 4,
    marginHorizontal: wp(2),
  },
  buttonOptions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(5),
    marginTop: hp(6),
  },
  retakeButton: {
    height: hp(5),
    width: wp(35),
    borderWidth: 2,
    borderRadius: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#fff',
  },
  retakeText: {
    fontSize: wp(3.9),
    fontFamily: 'Roboto-Bold',
    color: '#fff',
  },
  submitButton: {
    height: hp(5),
    width: wp(35),
    borderRadius: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  submitText: {
    fontSize: wp(3.9),
    fontFamily: 'Roboto-Bold',
    color: '#002366',
  },
});

//make this component available to the app
export default Help;
