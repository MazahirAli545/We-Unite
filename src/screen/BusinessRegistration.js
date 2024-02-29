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
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AuthHeader from '../component/AuthHeader';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {isEmailAddress} from '../provider/validation_Provider/FormValidator';
import {makeRequest} from '../api/ApiInfo';
import {async_keys, storeData} from '../api/UserPreference';
import {Dropdown} from 'react-native-element-dropdown';

// create a component
const BusinessRegistration = props => {
  const [error, setError] = useState({
    businessName: false,
    ownerName: false,
    email: false,
    number: false,
    selectedCategory: false,
    selectedCountry: false,
    password: false,
    address: false,
    description: false,
    offer: false,
    facebook: false,
    instagram: false,
    tiktok: false,
    linkedin: false,
    website: false,
  });

  const [inputs, setInputs] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    number: '',
    selectedCategory: '',
    selectedCountry: '',
    password: '',
    address: '',
    description: '',
    offer: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    linkedin: '',
    website: '',
  });

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [category, setCategory] = useState([
    {
      name: 'qwe',
    },
    {
      name: 'qe',
    },
    {
      name: 'qw',
    },
  ]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [country, setCountry] = useState([
    {
      name: 'qwe',
    },
    {
      name: 'qe',
    },
    {
      name: 'qw',
    },
  ]);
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
  const [businessImage, setbusinessImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showCamera1, setShowCamera1] = useState(false);
  const [{cameraRef}, {takePicture}] = useCamera(null);

  const handleBusinessNameChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, businessName: false});
    setBusinessName(sanitizedText);
  };
  const handleOwnerNameChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, ownerName: false});
    setOwnerName(sanitizedText);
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
    const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, address: false});
    setAddress(sanitizedText);
  };

  const handleDescriptionChange = text => {
    //  Remove non-alphabetic characters using a regular expression
    const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
    setError({...error, description: false});
    setDescription(sanitizedText);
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

  const handleShowCamera1 = () => {
    setModalVisible1(false);
    setShowCamera1(true);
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

        const imagePath = resizedImageURI.path;

        // Use rn-fetch-blob to read the image file
        const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

        setShowCamera(false);
        setModalVisible(false);
        setProfilePicture(imageBase64);
      }
    });
  };

  const handleAadharCameraUpload = async () => {
    try {
      // const {uri} = await takePicture(options);
      const options = {quality: 0.5, base64: true};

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

      const imagePath = resizedImageURI.path;

      // Use rn-fetch-blob to read the image file
      const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

      setShowCamera(false);
      setModalVisible(false);
      setProfilePicture(imageBase64);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePanFileUpload = () => {
    const newWidth = 500;
    const newHeight = 500;

    launchImageLibrary({mediaType: 'photo'}, async response => {
      if (!response.didCancel && !response.error) {
        const resizedImageURI = await ImageResizer.createResizedImage(
          response.assets[0].uri,
          newWidth,
          newHeight,
          'JPEG',
          100,
        );
        const imagePath = resizedImageURI.path;

        // Use rn-fetch-blob to read the image file
        const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');
        setbusinessImage(imageBase64);
        setShowCamera1(false);
        setModalVisible1(false);
      }
    });
  };

  const handlePanCameraUpload = async () => {
    // if (retake === false) {
    //   console.log(picture);
    //   setRetake(true);
    // } else {
    try {
      // const {uri} = await takePicture(options);
      const options = {quality: 0.5, base64: true};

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

      const imagePath = resizedImageURI.path;

      // Use rn-fetch-blob to read the image file
      const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

      setbusinessImage(imageBase64);
      setShowCamera1(false);
      setModalVisible1(false);
    } catch (error) {
      console.log(error);
    }
  };

    useEffect(() => {
      getBusinessCategory();
    }, []);

    const getBusinessCategory = async () => {
      try {
        //   setLoader(true);
        const response = await makeRequest('category');

        if (response) {
          const {Status, Data} = response;

          if (Status === true) {
            setCategory(Data);
          }
        }
        //   setLoader(false);
      } catch (error) {
        //   setLoader(false);
        console.log(error.message);
      }
    };

  const handleSignIn = () => {
    props.navigation.navigate('SignIn');
  };

  const handleSubmit = () => {
    const newErrors = {};
    let foundError = false;

    for (let key in inputs) {
      if (!inputs[key]?.toString()?.trim()) {
        newErrors[key] = true;
        foundError = true;
      } else if (key === 'email' && !isEmailAddress(inputs[key])) {
        newErrors[key] = true;
        foundError = true;
      }
    }

    setError(newErrors);
    if (foundError) return; // Prevent navigation if there are errors

    // preparing params
    const params = {
      business_name: inputs.businessName,
      owner_name: inputs.ownerName,
      mobile: inputs.number,
      business_category: inputs.selectedCategory,
      country: inputs.selectedCountry,
      email: inputs.email,
      password: inputs.password,
      address: inputs.address,
      business_description: inputs.description,
      offer: inputs.offer,
      profile: 'data:image/jpeg;base64,' + profilePicture,
      facebook: inputs.facebook,
      instagram: inputs.instagram,
      tiktok: inputs.tiktok,
      linkedIn: inputs.linkedin,
      website: inputs.website,
      business_image: 'data:image/jpeg;base64,' + businessImage,
    };

    // setLoader(true);
    makeRequest('business_register', params, true)
      .then(async result => {
        // await storeData(async_keys.user_detail);
        // setLoader(false);
        props.navigation.navigate('OtpScreen', {eMail: email});
      })
      .catch(e => {
        // setLoader(false);
        console.log('error', e);
      });
  };

  // const handleSubmit = () => {
  //   props.navigation.navigate('OtpScreen');
  // };

  return (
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
        {/* <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          style={{flex: 1}}
          contentContainerStyle={{flex: 1}}> */}
        <ScrollView>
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
                  }}>
                  <Text style={{color: '#fff', alignSelf: 'center'}}>+</Text>
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleCombinedUpload}
                style={{alignSelf: 'center', marginBottom: hp(2)}}>
                <Image
                  source={{uri: 'data:image/jpeg;base64,' + profilePicture}}
                  resizeMode="cover"
                  style={{
                    height: hp(20),
                    aspectRatio: 1 / 1,
                    borderRadius: wp(100),
                  }}
                />
              </TouchableOpacity>
            )}

            {/* <Entypo
              name="camera"
              size={24}
              color={'#fff'}
              style={{position: 'absolute', top: hp(23), left: wp(56)}}
            /> */}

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

            {/* <TouchableOpacity
              onPress={handleCombinedUpload1}
              activeOpacity={0.8}
              style={[
                styles.inputContainer,
                {
                  paddingVertical: hp(2),
                  justifyContent: 'center',
                  borderColor: businessImage === null ? '#D0D0D0' : '#D60B52',
                },
              ]}>
              {businessImage === null ? (
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      color: '#706F6F',
                      textTransform: 'uppercase',
                      alignSelf: 'center',
                    }}>
                    Upload Business Gallery
                  </Text>
                </View>
              ) : (
                // <View
                //   style={{
                //     flexDirection: 'row',
                //     justifyContent: 'space-around',
                //   }}>
                <Image
                  source={{uri: 'data:image/jpeg;base64,' + businessImage}}
                  resizeMode="cover"
                  style={{
                    height: hp(3),
                    aspectRatio: 1 / 1,
                    borderRadius: wp(100),
                    borderWidth: 1,
                    borderColor: '#D60B52',
                  }}
                />
                //   <Text
                //     style={{
                //       color: '#D60B52',
                //       textTransform: 'uppercase',
                //       alignSelf: 'center',
                //       marginLeft: wp(2),
                //     }}>
                //     Profile Uploaded
                //   </Text>
                // </View>
              )}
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
                {MessageProvider.upload_image}
              </Text>
            )} */}

            {businessImage === null ? (
              <TouchableOpacity
                onPress={handleCombinedUpload1}
                activeOpacity={0.8}
                style={[
                  styles.inputContainer,
                  {
                    paddingVertical: hp(2),
                    justifyContent: 'center',
                    borderColor: businessImage === null ? '#D0D0D0' : '#D60B52',
                  },
                ]}>
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      color: '#706F6F',
                      textTransform: 'uppercase',
                      alignSelf: 'center',
                    }}>
                    Upload Business Gallery
                  </Text>
                </View>
              </TouchableOpacity>
            ) : (
              <Image
                source={{uri: 'data:image/jpeg;base64,' + businessImage}}
                resizeMode="cover"
                style={{
                  height: hp(15),
                  aspectRatio: 2 / 1,
                  borderRadius: wp(3),
                  borderWidth: 1,
                  alignSelf: 'center',
                  marginVertical: hp(2),
                  // borderColor: '#D60B52',
                }}
              />
            )}
            {/* {error.businessImage && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(8),
                }}>
                {MessageProvider.upload_image}
              </Text>
            )} */}

            <Modal
              style={{margin: 0}}
              animationType="slide"
              transparent={true}
              visible={modalVisible1}
              onBackButtonPress={() => {
                setModalVisible1(false);
              }}
              onBackdropPress={() => {
                setModalVisible1(false);
              }}
              onRequestClose={() => {
                setModalVisible1(false);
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
                      onPress={handleShowCamera1}>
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
                      onPress={handlePanFileUpload}>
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
                      onPress={() => setModalVisible1(false)}>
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

            <TextInput
              placeholder="BUSINESS NAME"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={businessName}
              onChangeText={text => {
                handleInputs('businessName', text);
                handleBusinessNameChange(text);
              }}
              style={styles.inputContainer}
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
              placeholder="OWNER NAME"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={ownerName}
              onChangeText={text => {
                handleInputs('ownerName', text);
                handleOwnerNameChange(text);
              }}
              style={styles.inputContainer}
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
              placeholder="BUSINESS EMAIL"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={email}
              onChangeText={text => {
                handleInputs('email', text);
                handleEmailChange(text);
              }}
              style={styles.inputContainer}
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
              maxLength={11}
              value={number}
              onChangeText={text => {
                handleInputs('number', text);
                handleMobileChange(text);
              }}
              style={styles.inputContainer}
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
              // mode="auto"
              style={[
                styles.dropdown,
                {
                  marginHorizontal: wp(5),
                  borderWidth: 1,
                  borderColor: '#D0D0D0',
                  borderRadius: wp(100),
                  marginHorizontal: wp(8),
                  marginTop: hp(2),
                  paddingHorizontal: wp(5),
                  paddingVertical: hp(1),
                  color: '#000',
                },
                // isFocus && {borderColor: 'blue'},
              ]}
              itemTextStyle={{color: '#000'}}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={category}
              maxHeight={300}
              labelField="name"
              valueField="name"
              placeholder="BUSINESS CATEGORY"
              value={selectedCategory}
              // onFocus={() => setIsFocus(true)}
              // onBlur={() => setIsFocus(false)}
              onChange={item => {
                handleInputs('selectedCategory', item.name);
                setSelectedCategory(item.name);
                // setIsFocus(false);
              }}
            />
            {error.selectedCategory && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(5),
                }}>
                {MessageProvider.state}
              </Text>
            )}

            {/* <View style={styles.inputContainer1}> */}
            <Dropdown
              // mode="auto"
              style={[
                styles.dropdown,
                {
                  marginHorizontal: wp(5),
                  borderWidth: 1,
                  borderColor: '#D0D0D0',
                  borderRadius: wp(100),
                  marginHorizontal: wp(8),
                  marginTop: hp(2),
                  paddingHorizontal: wp(5),
                  paddingVertical: hp(1),
                  color: '#000',
                },
                // isFocus && {borderColor: 'blue'},
              ]}
              itemTextStyle={{color: '#000'}}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={country}
              //   search
              //   searchPlaceholder="Search..."
              maxHeight={300}
              labelField="name"
              valueField="name"
              placeholder="SELECT COUNTRY"
              value={selectedCountry}
              // onFocus={() => setIsFocus(true)}
              // onBlur={() => setIsFocus(false)}
              onChange={item => {
                handleInputs('selectedCountry', item.name);
                setSelectedCountry(item.name);
                // setIsFocus(false);
              }}
            />
            {/* </View> */}
            {error.selectedCountry && (
              <Text
                style={{
                  color: '#D70000',
                  fontSize: wp(3),
                  fontWeight: '500',
                  top: 5,
                  marginHorizontal: wp(5),
                }}>
                {MessageProvider.city}
              </Text>
            )}

            <View style={styles.inputContainer}>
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
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="BUSINESS DESCRIPTION"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={description}
              onChangeText={text => {
                handleInputs('description', text);
                handleDescriptionChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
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
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="FACEBOOKS"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={facebook}
              onChangeText={text => {
                handleInputs('facebook', text);
                handleFacebookChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="INSTAGRAMS"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={instagram}
              onChangeText={text => {
                handleInputs('instagram', text);
                handleInstagramChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="TIKTOK"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={tiktok}
              onChangeText={text => {
                handleInputs('tiktok', text);
                handleTiktokChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="LINKEDIN"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={linkedin}
              onChangeText={text => {
                handleInputs('linkedin', text);
                handleLinkedinChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
              </Text>
            )}

            <TextInput
              placeholder="WEBSITE URL"
              placeholderTextColor="#706F6F"
              textColor="#000"
              value={website}
              onChangeText={text => {
                handleInputs('website', text);
                handleWebsiteChange(text);
              }}
              style={styles.inputContainer}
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
                {MessageProvider.empty_businessName}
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
                <Text style={{color: '#D60B52', fontSize: wp(3)}}>SIGN IN</Text>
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

              <View style={modal.captureButton}>
                <TouchableOpacity
                  style={modal.insideCaptureButton}
                  onPress={() => handleAadharCameraUpload()}
                />
              </View>
            </View>

            <MaterialIcons
              name="cancel"
              size={24}
              color={'#fff'}
              style={modal.cancelContainer}
              onPress={() => setShowCamera(false)}
            />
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

              <View style={modal.captureButton}>
                <TouchableOpacity
                  style={modal.insideCaptureButton}
                  onPress={() => handlePanCameraUpload()}
                />
              </View>
            </View>

            <MaterialIcons
              name="cancel"
              size={24}
              color={'#fff'}
              style={modal.cancelContainer}
              onPress={() => setShowCamera1(false)}
            />
          </Modal>
        </ScrollView>
        {/* </KeyboardAwareScrollView> */}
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
    marginHorizontal: wp(8),
    marginTop: hp(2),
    paddingHorizontal: wp(5),
    fontSize: wp(3.5),
    color: '#000',
  },
  //   inputContainer1: {
  //     // flexDirection: 'row',
  //     // alignItems: 'center',
  //     justifyContent: 'center',
  //     borderColor: '#D0D0D0',
  //     borderWidth: 1,
  //     borderRadius: wp(100),
  //     marginHorizontal: wp(8),
  //     marginTop: hp(2),
  //     paddingHorizontal: wp(5),
  //     fontSize: wp(3.5),
  //     color: '#000',
  //   },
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
