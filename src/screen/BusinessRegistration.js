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
  ActivityIndicator,
  Alert,
  ToastAndroid,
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

import isUrl from 'is-url';

import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
import SubmitButton from '../component/SubmitButton';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AuthHeader from '../component/AuthHeader';

import uploadIcon from '../provider/local_Image_Provider/png/uploadIcon.png';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {isEmailAddress} from '../provider/validation_Provider/FormValidator';
import {BASE_URL, makeRequest} from '../api/ApiInfo';
import {async_keys, storeData} from '../api/UserPreference';
import {Dropdown} from 'react-native-element-dropdown';
import {FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Platform} from 'react-native';
import AppLoader from '../component/AppLoader';

// create a component
const BusinessRegistration = props => {
  const [error, setError] = useState({
    businessName: false,
    businessImage: false,
    profilePicture: false,
    ownerName: false,
    lastName: false,
    email: false,
    number: false,
    selectedCategory: false,
    selectedCountry: false,
    password: false,
    address: false,
    description: false,
    offer: false,
  });
  console.log('error', error);

  const [inputs, setInputs] = useState({
    businessName: '',
    businessImage: [],
    profilePicture: null,
    ownerName: '',
    lastName: '',
    email: '',
    number: '',
    selectedCategory: '',
    selectedCountry: '',
    password: '',
    address: '',
    description: '',
    offer: '',
  });
  console.log('inputs', inputs);

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [lastName, setlastName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [offer, setOffer] = useState('');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [website, setWebsite] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [businessImage, setbusinessImage] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showCamera1, setShowCamera1] = useState(false);
  const [{cameraRef}, {takePicture}] = useCamera(null);
  const [loading, setLoading] = useState(true); // State to manage loading
  const [apiLoader, setApiLoader] = useState(false); // State to manage loading

  useEffect(() => {
    getBusinessCategory();
    getCountry();
  }, []);

  const handleBusinessNameChange = text => {
    // Remove non-alphabetic characters and non-numeric characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z0-9\s]/g, '');
    setError({...error, businessName: false});
    setBusinessName(sanitizedText);
  };

  const handleOwnerNameChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z\s]/g, '');
    setError({...error, ownerName: false});
    setOwnerName(sanitizedText);
  };

  const handleLastNameChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z\s]/g, '');
    setError({...error, lastName: false});
    setlastName(sanitizedText);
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

  const handleAddressChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const sanitizedText = text.replace(/[^a-zA-Z]/g, '');
    setError({...error, address: false});
    setAddress(text);
  };

  const handleDescriptionChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    setError({...error, description: false});
    setDescription(text);
  };

  const handleOfferChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, offer: false});
    setOffer(text);
  };

  const handleFacebookChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, facebook: false});
    setFacebook(text);
  };

  const handleInstagramChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const text = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, instagram: false});
    setInstagram(text);
  };

  const handleTiktokChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const text = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, tiktok: false});
    setTiktok(text);
  };

  const handleLinkedinChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const text = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, linkedin: false});
    setLinkedin(text);
  };

  const handleWebsiteChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    // const text = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, website: false});
    setWebsite(text);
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

  const handleCombinedUpload1 = () => {
    setModalVisible1(true);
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
          profilePicture: {
            name: resizedImageURI.name,
            type: 'image/jpeg',
            uri: resizedImageURI.uri,
          },
        });
        setError({...error, profilePicture: false});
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

      console.log({data, resizedImageURI});

      setShowCamera(false);
      setModalVisible(false);
      setProfilePicture({
        name: resizedImageURI.name,
        type: 'image/jpeg',
        uri: resizedImageURI.uri,
      });
      setInputs({
        ...inputs,
        profilePicture: {
          name: resizedImageURI.name,
          type: 'image/jpeg',
          uri: resizedImageURI.uri,
        },
      });
      setError({...error, profilePicture: false});
    } catch (error) {
      console.log(error);
    }
  };

  const handleBusinessFileUpload = async () => {
    const newWidth = 500;
    const newHeight = 500;

    // Limiting the selection to only 5 images
    if (businessImage.length >= 5) {
      alert('You can only select up to 5 images.');
      return;
    }

    try {
      const response = await launchImageLibrary({
        mediaType: 'photo',
        multiple: true,
      });

      console.log(response.assets[0]);

      if (!response.didCancel && !response.error) {
        const resizedImages = await Promise.all(
          response.assets.map(async asset => {
            const resizedImage = await ImageResizer.createResizedImage(
              asset.uri,
              newWidth,
              newHeight,
              'JPEG',
              100,
            );

            return {
              name: asset.fileName,
              type: 'image/jpeg',
              uri: resizedImage.uri,
            };
          }),
        );

        //   // Combining new images with existing ones but limiting to 5
        setbusinessImage([
          ...resizedImages.slice(0, 5 - businessImage.length),
          ...businessImage,
        ]);
        setInputs({
          ...inputs,
          businessImage: [
            ...resizedImages.slice(0, 5 - businessImage.length),
            ...businessImage,
          ],
        });
        setError({...error, businessImage: false});
        setShowCamera1(false);
        setModalVisible1(false);
      }
    } catch (error) {
      console.log('Error selecting image:', error);
    }
  };

  // const handleBusinessCameraUpload = async () => {
  //   try {
  //     // const {uri} = await takePicture(options);
  //     const options = {quality: 0.5, base64: true};

  //     const data = await takePicture(options);

  //     const newWidth = 500;
  //     const newHeight = 500;

  //     const resizedImageURI = await ImageResizer.createResizedImage(
  //       data.uri,
  //       newWidth,
  //       newHeight,
  //       'JPEG',
  //       100,
  //     );

  //     const imagePath = resizedImageURI.path;

  //     // Use rn-fetch-blob to read the image file
  //     const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

  //     setbusinessImage(imageBase64);
  //     setShowCamera1(false);
  //     setModalVisible1(false);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const removeImage = index => {
    const updatedImages = [...businessImage];
    updatedImages.splice(index, 1);
    setbusinessImage(updatedImages);
  };

  const getBusinessCategory = async () => {
    setLoading(true);
    console.log(`${BASE_URL}category`);
    fetch(`${BASE_URL}category`, {method: 'GET', redirect: 'follow'})
      .then(res => {
        console.log('jhjd', res);
        return res.json();
      })
      .then(response => {
        if (response) {
          const {Status, Data} = response;

          if (Status === true) {
            setCategory(Data);
          }
        }
        setLoading(false);
      })
      .catch(e => {
        ToastAndroid.showWithGravity(
          'Something went wrong! Please try again',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
        );
        setLoading(false);
      });
  };

  const getCountry = async () => {
    setLoading(true);
    console.log(`${BASE_URL}country`);
    fetch(`${BASE_URL}country`, {method: 'GET', redirect: 'follow'})
      .then(res => {
        console.log('jhjd', res);
        return res.json();
      })
      .then(response => {
        if (response) {
          const {Status, Data} = response;

          if (Status === true) {
            setCountry(Data);
          }
        }
        setLoading(false);
      })
      .catch(e => {
        ToastAndroid.showWithGravity(
          'Something went wrong! Please try again',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
        );
        setLoading(false);
      });
  };

  const handleSignIn = () => {
    props.navigation.navigate('SignIn');
  };

  const handleSubmit = async () => {
    const newErrors = {};
    let foundError = false;

    for (let key in inputs) {
      if (
        key === 'facebook' ||
        key === 'instagram' ||
        key === 'linkedin' ||
        key === 'website' ||
        key === 'tiktok'
      ) {
        if (inputs[key]?.toString()?.trim() && !isUrl(inputs[key])) {
          newErrors[key] = true;
          foundError = true;
        }
      } else if (!inputs[key]?.toString()?.trim()) {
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
      //  else if (key === 'email' && !isEmailAddress(inputs[key])) {
      //   newErrors[key] = true;
      //   foundError = true;
      // }
    }

    setError(newErrors);
    if (foundError) return; // Prevent navigation if there are errors

    if (businessImage === null) {
      alert('Please upload a business image!');
      return;
    }

    const params = {
      business_name: inputs.businessName,
      owner_name: inputs.ownerName,
      last_name: inputs.lastName,
      mobile: inputs.number,
      business_category: inputs.selectedCategory,
      country: inputs.selectedCountry,
      email: inputs.email,
      password: inputs.password,
      address: inputs.address,
      business_description: inputs.description,
      offer: inputs.offer,
      profile: profilePicture,
      facebook: facebook || '',
      instagram: instagram || '',
      tiktok: tiktok || '',
      linkedIn: linkedin || '',
      website: website || '',
    };

    businessImage.map((obj, i) => {
      params[`business_image_${i + 1}`] = obj;
    });

    setApiLoader(true);

    makeRequest('business_register', params, true)
      .then(result => {
        console.log('result', result);
        setApiLoader(false);
        const {Status, message} = result;
        if (Status === true) {
          setLoading(false);
          props.navigation.navigate('OtpScreen', {eMail: email, sign: true});
        }
        if (Platform.OS == 'ios') {
          alert(message);
        } else {
          ToastAndroid.showWithGravity(
            message,
            ToastAndroid.LONG,
            ToastAndroid.TOP,
          );
        }
      })
      .catch(er => {
        if (Platform.OS == 'ios') {
          alert('Something went wrong! Please try again.');
        } else {
          ToastAndroid.showWithGravity(
            'Something went wrong! Please try again.',
            ToastAndroid.LONG,
            ToastAndroid.TOP,
          );
        }
        setApiLoader(false);
      });
  };

  // const handleSubmit = () => {
  //   props.navigation.navigate('OtpScreen');
  // };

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
      <ShimmerPlaceHolder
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
      />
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
            //   backgroundColor: '#000',
            flex: 1,
          }}>
          <AuthHeader title="Business REGISTRATION" />

          {/* {apiLoader && (
            <View
              style={{
                position: 'absolute',
                height: hp(100),
                width: wp(100),
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 999,
              }}>
              <View
                style={{
                  backgroundColor: '#000',
                  padding: wp(3),
                  borderRadius: 3,
                }}>
                <ActivityIndicator color="#fff" size="large" />
              </View>
            </View>
          )} */}
          <AppLoader loading={apiLoader} />
          {/* <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          style={{flex: 1}}
          contentContainerStyle={{flex: 1}}> */}
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{flex: 1, justifyContent: 'center'}}>
              {profilePicture === null ? (
                <TouchableOpacity
                  onPress={handleCombinedUpload}
                  style={{alignSelf: 'center', marginBottom: hp(2)}}>
                  <Image
                    source={businessProfile}
                    resizeMode="cover"
                    style={{
                      height: hp(20),
                      aspectRatio: 1 / 1,
                      borderRadius: wp(100),
                    }}
                  />
                  <View
                    style={{
                      backgroundColor: '#D60B52',
                      alignSelf: 'flex-end',
                      borderRadius: wp(100),
                      height: hp(3),
                      aspectRatio: 1 / 1,
                      marginRight: wp(4),
                      marginTop: hp(-4),
                      justifyContent: 'center',
                    }}>
                    <Text style={{color: '#fff', alignSelf: 'center'}}>+</Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={handleCombinedUpload}
                  style={{alignSelf: 'center', marginBottom: hp(2)}}>
                  <Image
                    source={{uri: profilePicture.uri}}
                    resizeMode="cover"
                    style={{
                      height: hp(20),
                      aspectRatio: 1 / 1,
                      borderRadius: wp(100),
                    }}
                  />
                </TouchableOpacity>
              )}
              {error.profilePicture && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_profile}
                </Text>
              )}

              <Modal
                style={{margin: 0}}
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onBackButtonPress={() => {
                  setModalVisible(false);
                }}
                onBackdropPress={() => {
                  setModalVisible(false);
                }}
                onRequestClose={() => {
                  setModalVisible(false);
                }}>
                <View style={styles.modalContainer}>
                  <View style={styles.modalContent}>
                    <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 1}}
                      colors={['#701750', '#D80D54']}
                      style={{
                        padding: 20,
                        borderTopLeftRadius: wp(10),
                        borderTopRightRadius: wp(10),
                      }}>
                      <TouchableOpacity
                        style={styles.option}
                        onPress={handleShowCamera}>
                        <Text
                          style={{
                            fontSize: wp(3.9),
                            fontFamily: 'Roboto-Bold',
                            color: '#fff',
                            marginLeft: wp(2),
                          }}>
                          Take Photo...
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.option}
                        onPress={handleProfilePicFileUpload}>
                        <Text
                          style={{
                            fontSize: wp(3.9),
                            fontFamily: 'Roboto-Bold',
                            color: '#fff',
                            marginLeft: wp(2),
                          }}>
                          Choose from Library...
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.option}
                        onPress={() => setModalVisible(false)}>
                        <Text
                          style={{
                            fontSize: wp(3.9),
                            fontFamily: 'Roboto-Bold',
                            color: '#fff',
                            marginLeft: wp(2),
                          }}>
                          Cancel
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                </View>
              </Modal>

              <ScrollView horizontal style={{marginHorizontal: wp(2)}}>
                {businessImage.map((image, index) => (
                  <View>
                    <TouchableOpacity
                      onPress={() => removeImage(index)}
                      style={styles.closeButton}>
                      <Text style={styles.closeButtonText}>X</Text>
                    </TouchableOpacity>
                    <Image
                      key={index}
                      source={{uri: image.uri}}
                      // source={image}
                      resizeMode="cover"
                      style={{
                        height: hp(15),
                        aspectRatio: 2 / 1,
                        borderRadius: wp(3),
                        borderWidth: 1,
                        alignSelf: 'center',
                        marginVertical: hp(2),
                        marginRight: wp(2),
                      }}
                    />
                  </View>
                ))}
              </ScrollView>

              <TouchableOpacity
                disabled={businessImage.length >= 5}
                onPress={handleBusinessFileUpload}
                activeOpacity={0.8}
                style={[
                  styles.inputContainer,
                  {
                    paddingVertical: hp(2),
                    justifyContent: 'center',
                    borderColor: '#D0D0D0',
                  },
                ]}>
                <View style={{flexDirection: 'row'}}>
                  <Image
                    source={uploadIcon}
                    style={{height: hp(3), width: hp(3), marginRight: wp(4)}}
                  />
                  <Text
                    style={{
                      color: '#706F6F',
                      textTransform: 'uppercase',
                      alignSelf: 'center',
                    }}>
                    {businessImage.length <= 0
                      ? 'Upload Business Gallery'
                      : businessImage.length <= 1
                      ? 'Add More (1/5)'
                      : businessImage.length <= 2
                      ? 'Add More (2/5)'
                      : businessImage.length <= 3
                      ? 'Add More (3/5)'
                      : businessImage.length <= 4
                      ? 'Add More (4/5)'
                      : 'Done (5/5)'}
                  </Text>
                </View>
              </TouchableOpacity>
              {error.businessImage && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_businessImage}
                </Text>
              )}

              <TextInput
                placeholder="BUSINESS NAME"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={businessName}
                onChangeText={text => {
                  handleInputs('businessName', text);
                  handleBusinessNameChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.businessName && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_businessName}
                </Text>
              )}

              <TextInput
                placeholder="FIRST NAME"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={ownerName}
                onChangeText={text => {
                  handleInputs('ownerName', text);
                  handleOwnerNameChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.ownerName && (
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

              <TextInput
                placeholder="LAST NAME"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={lastName}
                onChangeText={text => {
                  handleInputs('lastName', text);
                  handleLastNameChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.ownerName && (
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
              )}

              <TextInput
                placeholder="BUSINESS EMAIL"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={email}
                onChangeText={text => {
                  handleInputs('email', text);
                  handleEmailChange(text);
                }}
                // style={styles.inputContainer}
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

              <TextInput
                placeholder="BUSINESS MOBILE"
                placeholderTextColor="#706F6F"
                textColor="#000"
                keyboardType="number-pad"
                maxLength={13}
                value={number}
                onChangeText={text => {
                  handleInputs('number', text);
                  handleMobileChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.number && (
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

              <Dropdown
                // style={[
                //   styles.dropdown,
                //   {
                //     borderWidth: 1,
                //     borderColor: '#D0D0D0',
                //     borderRadius: wp(100),
                //     marginHorizontal: wp(8),
                //     marginTop: hp(2),
                //     paddingHorizontal: wp(5),
                //     paddingVertical: hp(1),
                //     color: '#000',
                //   },
                // ]}
                itemTextStyle={{color: '#000'}}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={category}
                maxHeight={300}
                labelField="name"
                valueField="id"
                placeholder="BUSINESS CATEGORY"
                value={selectedCategory}
                onChange={item => {
                  handleInputs('selectedCategory', item.id);
                  setSelectedCategory(item.id);
                }}
                style={Platform.select({
                  ios: [styles.dropdown, {paddingVertical: hp(2)}],
                  android: styles.dropdown,
                })}
              />

              {error.selectedCategory && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.select_category}
                </Text>
              )}

              <Dropdown
                // style={[
                //   styles.dropdown,
                //   {
                //     borderWidth: 1,
                //     borderColor: '#D0D0D0',
                //     borderRadius: wp(100),
                //     marginHorizontal: wp(8),
                //     marginTop: hp(2),
                //     paddingHorizontal: wp(5),
                //     paddingVertical: hp(1),
                //     color: '#000',
                //   },
                // ]}
                itemTextStyle={{color: '#000'}}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={country}
                maxHeight={300}
                labelField="name"
                valueField="id"
                placeholder="SELECT COUNTRY"
                value={selectedCountry}
                onChange={item => {
                  handleInputs('selectedCountry', item.id);
                  setSelectedCountry(item.id);
                }}
                style={Platform.select({
                  ios: [styles.dropdown, {paddingVertical: hp(2)}],
                  android: styles.dropdown,
                })}
              />
              {error.selectedCountry && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.select_country}
                </Text>
              )}

              <View
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(1)}],
                  android: styles.inputContainer,
                })}>
                <TextInput
                  placeholder="CREATE PASSWORD"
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

              <TextInput
                placeholder="BUSINESS ADDRESS"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={address}
                onChangeText={text => {
                  handleInputs('address', text);
                  handleAddressChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.address && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_business_add}
                </Text>
              )}

              {/* <TextInput
                multiline
                placeholder="BUSINESS DESCRIPTION"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={description}
                onChangeText={text => {
                  handleInputs('description', text);
                  handleDescriptionChange(text);
                }}
                // style={Platform.select({
                //   ios: [
                //     styles.inputContainer,
                //     {
                //       height: hp(25),
                //       borderRadius: wp(8),
                //       textAlignVertical: 'top',
                //       paddingVertical: hp(4),
                //     },
                //   ],
                //   android: [
                //     styles.inputContainer,
                //     {
                //       height: hp(25),
                //       borderRadius: wp(8),
                //       textAlignVertical: 'top',
                //       paddingVertical: hp(2),
                //     },
                //   ],
                // })}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.description && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_business_desc}
                </Text>
              )} */}

              <TextInput
                placeholder="BUSINESS DESCRIPTION"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={description}
                onChangeText={text => {
                  handleInputs('description', text);
                  handleDescriptionChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.description && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_business_desc}
                </Text>
              )}

              <TextInput
                placeholder="YOU OFFER TO THE WE UNITE USERS"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={offer}
                onChangeText={text => {
                  handleInputs('offer', text);
                  handleOfferChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.offer && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.empty_offer}
                </Text>
              )}

              <TextInput
                placeholder="FACEBOOK (PLEASE ENTER FULL LINK)"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={facebook}
                onChangeText={text => {
                  handleInputs('facebook', text);
                  handleFacebookChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />

              {error.facebook && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.valid_url}
                </Text>
              )}

              <TextInput
                placeholder="INSTAGRAM (PLEASE ENTER FULL LINK)"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={instagram}
                onChangeText={text => {
                  handleInputs('instagram', text);
                  handleInstagramChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.instagram && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.valid_url}
                </Text>
              )}

              <TextInput
                placeholder="TIKTOK (PLEASE ENTER FULL LINK)"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={tiktok}
                onChangeText={text => {
                  handleInputs('tiktok', text);
                  handleTiktokChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.tiktok && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.valid_url}
                </Text>
              )}

              <TextInput
                placeholder="LINKEDIN (PLEASE ENTER FULL LINK)"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={linkedin}
                onChangeText={text => {
                  handleInputs('linkedin', text);
                  handleLinkedinChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.linkedin && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.valid_url}
                </Text>
              )}

              <TextInput
                placeholder="WEBSITE URL (PLEASE ENTER FULL URL)"
                placeholderTextColor="#706F6F"
                textColor="#000"
                value={website}
                onChangeText={text => {
                  handleInputs('website', text);
                  handleWebsiteChange(text);
                }}
                // style={styles.inputContainer}
                style={Platform.select({
                  ios: [styles.inputContainer, {paddingVertical: hp(2)}],
                  android: styles.inputContainer,
                })}
              />
              {error.website && (
                <Text
                  style={{
                    color: '#D70000',
                    fontSize: wp(3),
                    fontWeight: '500',
                    top: 5,
                    marginHorizontal: wp(8),
                  }}>
                  {MessageProvider.valid_url}
                </Text>
              )}

              <SubmitButton
                title="Get Verified"
                style={{marginTop: hp(4)}}
                onPress={handleSubmit}
              />

              <View
                style={{
                  alignSelf: 'center',
                  flexDirection: 'row',
                  marginTop: hp(3),
                  marginBottom: hp(5),
                }}>
                <Text style={{fontSize: wp(3), color: '#706F6F'}}>
                  Already have an account?
                </Text>
                <TouchableOpacity
                  style={{marginLeft: wp(2)}}
                  onPress={handleSignIn}>
                  <Text style={{color: '#D60B52', fontSize: wp(3)}}>
                    SIGN IN
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <Modal
              style={modal.modalContainer}
              isVisible={showCamera}
              onBackdropPress={() => setShowCamera(false)}
              onBackButtonPress={() => setShowCamera(false)}>
              <View style={modal.outlineContainer}>
                {/* <Text style={modal.takeSelfieText}>Take Selfie</Text> */}

                <View style={modal.lineContainer}>
                  <View style={{marginRight: 'auto', marginLeft: wp(4)}}>
                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        height: 61,
                        // marginLeft: wp(8),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>

                  <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                        transform: [{rotate: '360deg'}],
                      }}
                    />

                    <View
                      style={{
                        height: 61,
                        marginLeft: wp(14),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>
                </View>

                <View style={modal.cameraContainer}>
                  <RNCamera
                    ref={cameraRef}
                    style={modal.preview}
                    type={RNCamera.Constants.Type.front}
                    captureAudio={false}
                  />
                </View>

                <View style={modal.lineContainer}>
                  <View
                    style={{
                      marginRight: 'auto',
                      marginLeft: wp(4),
                    }}>
                    <View
                      style={{
                        height: 61,
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>

                  <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
                    <View
                      style={{
                        height: 61,
                        marginLeft: wp(14),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                        transform: [{rotate: '360deg'}],
                      }}
                    />
                  </View>
                </View>

                <View style={modal.captureButton}>
                  <TouchableOpacity
                    style={modal.insideCaptureButton}
                    onPress={() => handleProfileCameraUpload()}
                  />
                </View>
              </View>

              {/* <MaterialIcons
              name="cancel"
              size={24}
              color={'#fff'}
              style={modal.cancelContainer}
              onPress={() => setShowCamera(false)}
            /> */}
            </Modal>

            <Modal
              style={modal.modalContainer}
              isVisible={showCamera1}
              onBackdropPress={() => setShowCamera1(false)}
              onBackButtonPress={() => setShowCamera1(false)}>
              <View style={modal.outlineContainer}>
                {/* <Text style={modal.takeSelfieText}>Take Selfie</Text> */}

                <View style={modal.lineContainer}>
                  <View style={{marginRight: 'auto', marginLeft: wp(4)}}>
                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        height: 61,
                        // marginLeft: wp(8),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>

                  <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                        transform: [{rotate: '360deg'}],
                      }}
                    />

                    <View
                      style={{
                        height: 61,
                        marginLeft: wp(14),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>
                </View>

                <View style={modal.cameraContainer}>
                  <RNCamera
                    ref={cameraRef}
                    style={modal.preview}
                    type={RNCamera.Constants.Type.back}
                    captureAudio={false}
                  />
                </View>

                <View style={modal.lineContainer}>
                  <View
                    style={{
                      marginRight: 'auto',
                      marginLeft: wp(4),
                    }}>
                    <View
                      style={{
                        height: 61,
                        // marginLeft: wp(8),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                      }}
                    />
                  </View>

                  <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
                    <View
                      style={{
                        height: 61,
                        marginLeft: wp(14),
                        width: 6,
                        backgroundColor: '#fff',
                      }}
                    />

                    <View
                      style={{
                        // marginLeft: wp(8),
                        height: 6,
                        width: 61,
                        backgroundColor: '#fff',
                        transform: [{rotate: '360deg'}],
                      }}
                    />
                  </View>
                </View>
              </View>
            </Modal>
          </ScrollView>
          {/* </KeyboardAwareScrollView> */}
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
    marginHorizontal: wp(8),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },

  formText: {
    // paddingVertical: hp(2),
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
  dropdown: {
    color: '#000',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: wp(100),
    marginHorizontal: wp(8),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    paddingVertical: hp(1),
    // color: '#000',
  },
  placeholderStyle: {
    color: '#706F6F',
    fontSize: wp(3.5),
  },
  inputSearchStyle: {
    fontSize: wp(3.5),
    fontFamily: 'Roboto-Regular',
    color: '#eee',
    marginLeft: wp(2),
  },
  iconStyle: {
    color: '#000',
  },
  selectedTextStyle: {
    color: '#000',
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 1,
    backgroundColor: '#D60B52',
    borderRadius: wp(10),
    width: wp(5),
    height: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFF',
    fontSize: wp(2),
    fontWeight: 'bold',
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
export default BusinessRegistration;
