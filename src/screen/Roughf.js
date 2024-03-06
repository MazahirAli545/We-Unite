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

import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
import SubmitButton from '../component/SubmitButton';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
import AuthHeader from '../component/AuthHeader';

import uploadIcon from '../provider/local_Image_Provider/png/uploadIcon.png';
import {makeRequest} from '../api/ApiInfo';
import {async_keys, storeData} from '../api/UserPreference';
import {Dropdown} from 'react-native-element-dropdown';

// create a component
const BusinessRegistration = props => {
  const [error, setError] = useState({
    businessName: false,
    email: false,
    selectedCategory: false,
    selectedCountry: false,
    password: false,
    address: false,
    description: false,
    offer: false,
  });

  const [inputs, setInputs] = useState({
    businessName: '',
    email: '',
    selectedCategory: '',
    selectedCountry: '',
    password: '',
    address: '',
    description: '',
    offer: '',
  });

  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [offer, setOffer] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [businessImage, setbusinessImage] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showCamera1, setShowCamera1] = useState(false);
  const [{cameraRef}, {takePicture}] = useCamera(null);
  const [loading, setLoading] = useState(true); // State to manage loading

  const handleBusinessNameChange = text => {
    const sanitizedText = text.replace(/[^a-zA-Z]/g, '');
    setError({...error, businessName: false});
    setBusinessName(sanitizedText);
  };

  const handleEmailChange = text => {
    setError({...error, email: false});
    setEmail(text);
  };

  const handlePasswordChange = text => {
    setError({...error, password: false});
    setPassword(text);
  };

  const handleAddressChange = text => {
    setError({...error, address: false});
    setAddress(text);
  };

  const handleDescriptionChange = text => {
    const sanitizedText = text.replace(/[^a-zA-Z]/g, '');
    setError({...error, description: false});
    setDescription(sanitizedText);
  };

  const handleOfferChange = text => {
    setError({...error, offer: false});
    setOffer(text);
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

        const imagePath = resizedImageURI.path;

        // Use rn-fetch-blob to read the image file
        const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

        setShowCamera(false);
        setModalVisible(false);
        setProfilePicture(imageBase64);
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
            return {uri: resizedImage.uri};
            // return {uri: `file://${resizedImage}`};
          }),
        );

        // const imagePath = resizedImages.path;

        // Combining new images with existing ones but limiting to 5
        setbusinessImage([
          ...resizedImages.slice(0, 5 - businessImage.length),
          ...businessImage,
        ]);
        setShowCamera1(false);
        setModalVisible1(false);
      }
    } catch (error) {
      console.log('Error selecting image:', error);
    }
  };

  const removeImage = index => {
    const updatedImages = [...businessImage];
    updatedImages.splice(index, 1);
    setbusinessImage(updatedImages);
  };

  useEffect(() => {
    getBusinessCategory();
    getCountry();
  }, []);

  const getBusinessCategory = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('category');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setCategory(Data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const getCountry = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('country');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setCountry(Data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const handleSubmit = async () => {
    const newErrors = {};
    let foundError = false;

    for (let key in inputs) {
      if (!inputs[key]?.toString()?.trim()) {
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
      'business_image[]': businessImage.map(
        item => 'data:image/jpeg;base64,' + item.uri,
      ),
    };

    setLoading(true);
    makeRequest('business_register', params, true)
      .then(async result => {
        // await storeData(async_keys.user_detail);
        setLoading(false);
        props.navigation.navigate('OtpScreen', {eMail: email});
      })
      .catch(e => {
        setLoading(false);
        console.log('error', e);
      });
  };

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
                    source={image}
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
            {/* )} */}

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

            <SubmitButton
              title="Get Verified"
              style={{marginTop: hp(4)}}
              onPress={handleSubmit}
            />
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

              <View style={modal.captureButton}>
                <TouchableOpacity
                  style={modal.insideCaptureButton}
                  onPress={() => handleBusinessCameraUpload()}
                />
              </View>
            </View>
          </Modal>
        </ScrollView>
        {/* </KeyboardAwareScrollView> */}
      </View>
    </ImageBackground>
  );
};

//make this component available to the app
export default BusinessRegistration;
