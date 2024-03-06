// //import liraries
// import React, {Component, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ImageBackground,
//   TextInput,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import LinearGradient from 'react-native-linear-gradient';
// import RNFetchBlob from 'rn-fetch-blob';
// import {RNCamera} from 'react-native-camera';
// import {useCamera} from 'react-native-camera-hooks';
// import ImageResizer from 'react-native-image-resizer';
// import Modal from 'react-native-modal';

// import Feather from 'react-native-vector-icons/Feather';
// import {MessageProvider} from '..//provider/message_Provider/MessageProvider';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
// import {Divider} from 'react-native-paper';
// import SubmitButton from '../component/SubmitButton';
// import NormalButton from '../component/NormalButton';
// import Entypo from 'react-native-vector-icons/Entypo';
// import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

// //images
// import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
// import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';
// import ic_show from '../provider/local_Image_Provider/png/ic_show.png';
// import ic_hide from '../provider/local_Image_Provider/png/ic_hide.png';
// import AuthHeader from '../component/AuthHeader';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import {isEmailAddress} from '../provider/validation_Provider/FormValidator';
// import {makeRequest} from '../api/ApiInfo';
// import {async_keys, storeData} from '../api/UserPreference';
// import AppLoader from '../component/AppLoader';

// // create a component
// const UserRegistration = props => {
//   const [error, setError] = useState({
//     name: false,
//     lastName: false,
//     email: false,
//     number: false,
//     password: false,
//   });

//   const [inputs, setInputs] = useState({
//     name: '',
//     lastName: '',
//     email: '',
//     number: '',
//     password: '',
//   });

//   const [loader, setLoader] = useState(false);
//   const [name, setName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [number, setNumber] = useState('');
//   const [password, setPassword] = useState('');
//   const [profilePicture, setProfilePicture] = useState(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [showCamera, setShowCamera] = useState(false);
//   const [{cameraRef}, {takePicture}] = useCamera(null);

//   const handleNameChange = text => {
//     //  Remove non-alphabetic characters using a regular expression
//     const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
//     setError({...error, name: false});
//     setName(sanitizedText);
//   };

//   const handleLastChange = text => {
//     //  Remove non-alphabetic characters using a regular expression
//     const sanitizedText = text.replace(/[^a-zA-Z]/g, ' ');
//     setError({...error, name: false});
//     setLastName(sanitizedText);
//   };

//   const handleEmailChange = text => {
//     setError({...error, email: false});
//     setEmail(text);
//   };

//   const handleMobileChange = text => {
//     setError({...error, number: false});
//     setNumber(text.replace(/[^0-9]/g, ''));
//   };

//   const handlePasswordChange = text => {
//     setError({...error, password: false});
//     setPassword(text);
//   };

//   const handleInputs = (key, val) => {
//     setError({...error, [key]: false});
//     setInputs({...inputs, [key]: val});
//   };

//   const [hidePassword, setHidePassword] = useState(true);

//   const setPasswordVisibility = () => {
//     setHidePassword(!hidePassword);
//   };

//   // Image Upload Functionality
//   const handleCombinedUpload = () => {
//     setModalVisible(true);
//   };

//   // Camera Modal Functions
//   const handleShowCamera = () => {
//     setModalVisible(false);
//     setShowCamera(true);
//   };

//   const handleProfilePicFileUpload = async () => {
//     launchImageLibrary({mediaType: 'photo'}, async response => {
//       if (!response.didCancel && !response.error) {
//         const newWidth = 500;
//         const newHeight = 500;

//         const resizedImageURI = await ImageResizer.createResizedImage(
//           response.assets[0].uri,
//           newWidth,
//           newHeight,
//           'JPEG',
//           100,
//         );

//         const imagePath = resizedImageURI.path;

//         // Use rn-fetch-blob to read the image file
//         const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

//         setShowCamera(false);
//         setModalVisible(false);
//         setProfilePicture(imageBase64);
//       }
//     });
//   };

//   const handleAadharCameraUpload = async () => {
//     try {
//       // const {uri} = await takePicture(options);
//       const options = {quality: 0.5, base64: true};

//       const data = await takePicture(options);

//       const newWidth = 500;
//       const newHeight = 500;

//       const resizedImageURI = await ImageResizer.createResizedImage(
//         data.uri,
//         newWidth,
//         newHeight,
//         'JPEG',
//         100,
//       );

//       const imagePath = resizedImageURI.path;

//       // Use rn-fetch-blob to read the image file
//       const imageBase64 = await RNFetchBlob.fs.readFile(imagePath, 'base64');

//       setShowCamera(false);
//       setModalVisible(false);
//       setProfilePicture(imageBase64);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleSignIn = () => {
//     props.navigation.navigate('SignIn');
//   };

//   const handleSubmit = () => {
//     const newErrors = {};
//     let foundError = false;

//     for (let key in inputs) {
//       if (!inputs[key]?.toString()?.trim()) {
//         newErrors[key] = true;
//         foundError = true;
//       } else if (key === 'email' && !isEmailAddress(inputs[key])) {
//         newErrors[key] = true;
//         foundError = true;
//       }
//     }

//     setError(newErrors);
//     if (foundError) return; // Prevent navigation if there are errors

//     // preparing params
//     const params = {
//       name: inputs.name,
//       last_name: inputs.lastName,
//       email: inputs.email,
//       mobile: inputs.number,
//       password: inputs.password,
//       profile: 'data:image/jpeg;base64,' + profilePicture,
//     };

//     setLoader(true);
//     makeRequest('user_register', params, true)
//       .then(async result => {
//         // await storeData(async_keys.user_detail);
//         setLoader(false);
//         props.navigation.navigate('OtpScreen', {eMail: email});
//       })
//       .catch(e => {
//         setLoader(false);
//         console.log('error', e);
//       });
//   };

//   // const handleSubmit = () => {
//   //   props.navigation.navigate('OtpScreen');
//   // };

//   return (
//     <ImageBackground
//       source={BackgroundImage_1}
//       resizeMode="cover"
//       style={styles.container}>
//       <View
//         style={{
//           backgroundColor: 'rgba(255, 255, 255, 0.95)',
//           flex: 1,
//         }}>
//         <AppLoader loading={loader} />
//         <AuthHeader title="USER REGISTRATION" />
//         {/* <KeyboardAwareScrollView
//           keyboardShouldPersistTaps="handled"
//           style={{flex: 1}}
//           contentContainerStyle={{flex: 1}}> */}
//         <ScrollView>
//           <View style={{flex: 1, justifyContent: 'center', marginTop: hp(6)}}>
//             <TextInput
//               placeholder="FIRST NAME"
//               placeholderTextColor="#706F6F"
//               textColor="#000"
//               value={name}
//               onChangeText={text => {
//                 handleInputs('name', text);
//                 handleNameChange(text);
//               }}
//               style={styles.inputContainer}
//             />
//             {error.name && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.empty_name}
//               </Text>
//             )}
//             <TextInput
//               placeholder="LAST NAME"
//               placeholderTextColor="#706F6F"
//               textColor="#000"
//               value={lastName}
//               onChangeText={text => {
//                 handleInputs('lastName', text);
//                 handleLastChange(text);
//               }}
//               style={styles.inputContainer}
//             />
//             {error.lastName && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.empty_name}
//               </Text>
//             )}

//             <TextInput
//               placeholder="EMAIL"
//               placeholderTextColor="#706F6F"
//               textColor="#000"
//               value={email}
//               onChangeText={text => {
//                 handleInputs('email', text);
//                 handleEmailChange(text);
//               }}
//               style={styles.inputContainer}
//             />
//             {error.email && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.valid_email}
//               </Text>
//             )}

//             <TextInput
//               placeholder="MOBILE NUMBER"
//               placeholderTextColor="#706F6F"
//               textColor="#000"
//               keyboardType="number-pad"
//               maxLength={11}
//               value={number}
//               onChangeText={text => {
//                 handleInputs('number', text);
//                 handleMobileChange(text);
//               }}
//               style={styles.inputContainer}
//             />
//             {error.number && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.number}
//               </Text>
//             )}

//             <View style={styles.inputContainer}>
//               <TextInput
//                 placeholder="CREATE PASSWORD"
//                 placeholderTextColor={'#706F6F'}
//                 textColor="#000"
//                 style={styles.formText}
//                 value={password}
//                 secureTextEntry={hidePassword}
//                 onChangeText={text => {
//                   handleInputs('password', text);
//                   handlePasswordChange(text);
//                 }}
//               />
//               <TouchableOpacity
//                 activeOpacity={0.8}
//                 style={styles.touchAbleButton}
//                 onPress={setPasswordVisibility}>
//                 <Image
//                   source={hidePassword ? ic_hide : ic_show}
//                   style={[styles.buttonImage, {tintColor: '#ABB3BB'}]}
//                 />
//               </TouchableOpacity>
//             </View>
//             {error.password && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.password}
//               </Text>
//             )}

//             <TouchableOpacity
//               onPress={handleCombinedUpload}
//               activeOpacity={0.8}
//               style={[
//                 styles.inputContainer,
//                 {
//                   paddingVertical: hp(2),
//                   justifyContent: 'center',
//                   borderColor: profilePicture === null ? '#D0D0D0' : '#D60B52',
//                 },
//               ]}>
//               <View style={{flexDirection: 'row'}}>
//                 <Text
//                   style={{
//                     color: profilePicture === null ? '#706F6F' : '#D60B52',
//                     textTransform: 'uppercase',
//                     alignSelf: 'center',
//                   }}>
//                   {profilePicture === null
//                     ? 'Upload image'
//                     : 'Profile Uploaded'}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//             {error.profilePicture && (
//               <Text
//                 style={{
//                   color: '#D70000',
//                   fontSize: wp(3),
//                   fontWeight: '500',
//                   top: 5,
//                   marginHorizontal: wp(8),
//                 }}>
//                 {MessageProvider.upload_image}
//               </Text>
//             )}

//             <Modal
//               style={{margin: 0}}
//               animationType="slide"
//               transparent={true}
//               visible={modalVisible}
//               onBackButtonPress={() => {
//                 setModalVisible(false);
//               }}
//               onBackdropPress={() => {
//                 setModalVisible(false);
//               }}
//               onRequestClose={() => {
//                 setModalVisible(false);
//               }}>
//               <View style={styles.modalContainer}>
//                 <View style={styles.modalContent}>
//                   <LinearGradient
//                     start={{x: 0, y: 0}}
//                     end={{x: 1, y: 1}}
//                     colors={['#701750', '#D80D54']}
//                     style={{
//                       padding: 20,
//                       borderTopLeftRadius: wp(10),
//                       borderTopRightRadius: wp(10),
//                     }}>
//                     <TouchableOpacity
//                       style={styles.option}
//                       onPress={handleShowCamera}>
//                       <Text
//                         style={{
//                           fontSize: wp(3.9),
//                           fontFamily: 'Roboto-Bold',
//                           color: '#fff',
//                           marginLeft: wp(2),
//                         }}>
//                         Take Photo...
//                       </Text>
//                     </TouchableOpacity>
//                     <TouchableOpacity
//                       style={styles.option}
//                       onPress={handleProfilePicFileUpload}>
//                       <Text
//                         style={{
//                           fontSize: wp(3.9),
//                           fontFamily: 'Roboto-Bold',
//                           color: '#fff',
//                           marginLeft: wp(2),
//                         }}>
//                         Choose from Library...
//                       </Text>
//                     </TouchableOpacity>
//                     <TouchableOpacity
//                       style={styles.option}
//                       onPress={() => setModalVisible(false)}>
//                       <Text
//                         style={{
//                           fontSize: wp(3.9),
//                           fontFamily: 'Roboto-Bold',
//                           color: '#fff',
//                           marginLeft: wp(2),
//                         }}>
//                         Cancel
//                       </Text>
//                     </TouchableOpacity>
//                   </LinearGradient>
//                 </View>
//               </View>
//             </Modal>

//             <Text
//               style={{
//                 textAlign: 'center',
//                 alignSelf: 'center',
//                 marginHorizontal: wp(8),
//                 fontSize: wp(3),
//                 marginTop: hp(6),
//                 color: '#828282',
//               }}>
//               By Registering, you acknowledge & agree to abide by our{' '}
//               <Text style={{color: '#D60B52'}}>TERMS & CONDITIONS</Text> and{' '}
//               <Text style={{color: '#D60B52'}}>PRIVACY POLICY</Text>
//             </Text>

//             <SubmitButton
//               title="SIGN UP NOW"
//               style={{marginTop: hp(4)}}
//               onPress={handleSubmit}
//             />

//             <View
//               style={{
//                 alignSelf: 'center',
//                 flexDirection: 'row',
//                 marginVertical: hp(6),
//               }}>
//               <Text style={{fontSize: wp(3), color: '#706F6F'}}>
//                 Already have an account?
//               </Text>
//               <TouchableOpacity
//                 style={{marginLeft: wp(2)}}
//                 onPress={handleSignIn}>
//                 <Text style={{color: '#D60B52', fontSize: wp(3)}}>SIGN IN</Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <Modal
//             style={modal.modalContainer}
//             isVisible={showCamera}
//             onBackdropPress={() => setShowCamera(false)}
//             onBackButtonPress={() => setShowCamera(false)}>
//             <View style={modal.outlineContainer}>
//               {/* <Text style={modal.takeSelfieText}>Take Selfie</Text> */}

//               <View style={modal.lineContainer}>
//                 <View style={{marginRight: 'auto', marginLeft: wp(4)}}>
//                   <View
//                     style={{
//                       // marginLeft: wp(8),
//                       height: 6,
//                       width: 61,
//                       backgroundColor: '#fff',
//                     }}
//                   />

//                   <View
//                     style={{
//                       height: 61,
//                       // marginLeft: wp(8),
//                       width: 6,
//                       backgroundColor: '#fff',
//                     }}
//                   />
//                 </View>

//                 <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
//                   <View
//                     style={{
//                       // marginLeft: wp(8),
//                       height: 6,
//                       width: 61,
//                       backgroundColor: '#fff',
//                       transform: [{rotate: '360deg'}],
//                     }}
//                   />

//                   <View
//                     style={{
//                       height: 61,
//                       marginLeft: wp(14),
//                       width: 6,
//                       backgroundColor: '#fff',
//                     }}
//                   />
//                 </View>
//               </View>

//               <View style={modal.cameraContainer}>
//                 <RNCamera
//                   ref={cameraRef}
//                   style={modal.preview}
//                   type={RNCamera.Constants.Type.front}
//                   captureAudio={false}
//                 />
//               </View>

//               <View style={modal.lineContainer}>
//                 <View
//                   style={{
//                     marginRight: 'auto',
//                     marginLeft: wp(4),
//                   }}>
//                   <View
//                     style={{
//                       height: 61,
//                       // marginLeft: wp(8),
//                       width: 6,
//                       backgroundColor: '#fff',
//                     }}
//                   />

//                   <View
//                     style={{
//                       // marginLeft: wp(8),
//                       height: 6,
//                       width: 61,
//                       backgroundColor: '#fff',
//                     }}
//                   />
//                 </View>

//                 <View style={{marginLeft: 'auto', marginRight: wp(4)}}>
//                   <View
//                     style={{
//                       height: 61,
//                       marginLeft: wp(14),
//                       width: 6,
//                       backgroundColor: '#fff',
//                     }}
//                   />

//                   <View
//                     style={{
//                       // marginLeft: wp(8),
//                       height: 6,
//                       width: 61,
//                       backgroundColor: '#fff',
//                       transform: [{rotate: '360deg'}],
//                     }}
//                   />
//                 </View>
//               </View>

//               <View style={modal.captureButton}>
//                 <TouchableOpacity
//                   style={modal.insideCaptureButton}
//                   onPress={() => handleAadharCameraUpload()}
//                 />
//               </View>
//             </View>

//             <MaterialIcons
//               name="cancel"
//               size={24}
//               color={'#fff'}
//               style={modal.cancelContainer}
//               onPress={() => setShowCamera(false)}
//             />
//           </Modal>
//         </ScrollView>
//         {/* </KeyboardAwareScrollView> */}
//       </View>
//     </ImageBackground>
//   );
// };

// // define your styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     height: '100%',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderColor: '#D0D0D0',
//     borderWidth: 1,
//     borderRadius: wp(100),
//     marginHorizontal: wp(8),
//     marginTop: hp(2),
//     paddingHorizontal: wp(5),
//     fontSize: wp(3.5),
//     color: '#000',
//   },
//   formText: {
//     // paddingVertical: hp(2),
//     fontSize: wp(3.5),
//     flex: 1,
//     color: '#000',
//   },
//   buttonImage: {
//     resizeMode: 'contain',
//     height: hp(3.5),
//     aspectRatio: 1 / 1,
//   },
//   verticalLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: '#E1E1E1',
//     marginHorizontal: wp(2),
//   },
//   modalContainer: {
//     // flex: 1
//     // justifyContent: 'flex-end',
//   },
//   modalContent: {
//     // backgroundColor: '#23416e',
//     // borderTopLeftRadius: 10,
//     // borderTopRightRadius: 10,
//     // padding: 20,
//     top: hp(40),
//     width: '100%',
//   },
//   option: {
//     padding: 10,
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
// });

// // Modal Style
// const modal = StyleSheet.create({
//   modalContainer: {
//     backgroundColor: '#303030',
//     maxHeight: 700,
//     borderRadius: wp(2),
//     top: hp(5),
//   },
//   cancelContainer: {
//     position: 'absolute',
//     right: 0,
//     top: 0,
//     margin: wp(2),
//     width: wp(7),
//     height: hp(4),
//     marginTop: hp(2),
//   },
//   outlineContainer: {},
//   takeSelfieText: {
//     fontSize: wp(3.8),
//     fontFamily: 'Roboto-Bold',
//     color: '#fff',
//     textAlign: 'center',
//     marginBottom: hp(10),
//   },
//   lineContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   cameraContainer: {
//     height: hp(40),
//     // flex: 1,
//     // width: wp(20),
//     // alignItems: 'center',
//     justifyContent: 'center',
//     // borderWidth: 1,
//     // marginHorizontal: wp(4),
//     // marginVertical: hp(2),
//     marginHorizontal: wp(10),
//     // paddingVertical: hp(10),
//   },
//   preview: {
//     // flex: 1,
//     height: hp(47),
//     // width: wp(40),
//     // justifyContent: 'center',
//     // alignItems: 'center',
//     // justifyContent: 'flex-end',
//     // alignItems: 'center',
//     marginHorizontal: wp(4),
//     // marginVertical: hp(2),
//   },
//   captureButton: {
//     width: 70,
//     height: 70,
//     borderWidth: 3,
//     borderColor: '#fff',
//     borderRadius: wp(100),
//     alignSelf: 'center',
//     marginVertical: hp(2),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   insideCaptureButton: {
//     width: 65,
//     height: 65,
//     borderRadius: wp(100),
//     backgroundColor: '#4f4f4f',
//   },
//   captureContainer: {
//     alignSelf: 'center',
//     height: hp(40),
//     width: wp(78),
//     // backgroundColor: '#fff',
//     padding: wp(2),

//     alignItems: 'center',
//     justifyContent: 'center',
//     // paddingBottom: hp(30),
//   },
//   imageStyle: {
//     height: hp(47),
//     // width: wp(80),
//     aspectRatio: 3 / 4,
//     marginHorizontal: wp(2),
//   },
//   buttonOptions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: wp(5),
//     marginTop: hp(6),
//   },
//   retakeButton: {
//     height: hp(5),
//     width: wp(35),
//     borderWidth: 2,
//     borderRadius: wp(2),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderColor: '#fff',
//   },
//   retakeText: {
//     fontSize: wp(3.9),
//     fontFamily: 'Roboto-Bold',
//     color: '#fff',
//   },
//   submitButton: {
//     height: hp(5),
//     width: wp(35),
//     borderRadius: wp(2),
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//   },
//   submitText: {
//     fontSize: wp(3.9),
//     fontFamily: 'Roboto-Bold',
//     color: '#002366',
//   },
// });

// //make this component available to the app
// export default UserRegistration;

// const removeImage = index => {
//     const updatedImages = [...businessImages];
//     updatedImages.splice(index, 1);
//     setBusinessImages(updatedImages);
//   };

{
  /* <TouchableOpacity onPress={() => removeImage(index)} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>X</Text> */
}

// closeButton: {
//     position: 'absolute',
//     top: 0,
//     right: 0,
//     zIndex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     borderRadius: wp(10),
//     width: wp(4),
//     height: wp(4),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   closeButtonText: {
//     color: '#FFF',
//     fontSize: wp(3),
//     fontWeight: 'bold',
//   },

// import React, { Component, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   FlatList,
//   ScrollView,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import LinearGradient from 'react-native-linear-gradient';
// import FooterComponent from '../component/FooterComponent';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
// import { makeRequest } from '../api/ApiInfo';
// import { Dropdown } from 'react-native-element-dropdown';

// // create a component
// const HomeScreen = (props) => {
//   const [category, setCategory] = useState([]);
//   const [post, setpost] = useState([]);
//   const [profile, setProfile] = useState([]);
//   const [globeDrop, setglobeDrop] = useState([
//     {
//       name: 'qwe',
//     },
//     {
//       name: 'qe',
//     },
//     {
//       name: 'qw',
//     },
//   ]);
//   const [selectedglobeDrop, setSelectedglobeDrop] = useState('');
//   const [loading, setLoading] = useState(true); // State to manage loading
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   useEffect(() => {
//     getDetail();
//     getBusinessCategory();
//     getHome();
//   }, []);

//   const getDetail = async () => {
//     try {
//       const response = await makeRequest('get_profile');

//       if (response) {
//         const { Status, Data } = response;

//         if (Status === true) {
//           setProfile(Data);
//         }
//       }
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   const getBusinessCategory = async () => {
//     try {
//       setLoading(true);
//       const response = await makeRequest('category');

//       if (response) {
//         const { Status, Data } = response;

//         if (Status === true) {
//           setCategory(Data);
//         }
//       }
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       console.log(error.message);
//     }
//   };

//   const getHome = async () => {
//     try {
//       setLoading(true);
//       const response = await makeRequest('home');

//       if (response) {
//         const { Status, Data } = response;

//         if (Status === true) {
//           setpost(Data);
//         }
//       }
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       console.log(error.message);
//     }
//   };

//   const categoryItem = ({ item }) => {
//     return (
//       <View style={{ marginHorizontal: wp(2) }}>
//         <TouchableOpacity
//           onPress={() => setSelectedCategory(item)}
//           style={[
//             styles.categoryContainer,
//             selectedCategory === item && { backgroundColor: 'purple' },
//           ]}
//         >
//           <Text style={{ color: '#706F6F' }}>{item.name}</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   };

//   const postItem = ({ item }) => {
//     return (
//       <View style={{ alignSelf: 'center', marginHorizontal: hp(2) }}>
//         {/* Your post item rendering code */}
//       </View>
//     );
//   };

//   // Rest of your code...

//   return (
//     // Your return statement...
//   );
// };

// // define your styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   categoryContainer: {
//     paddingVertical: hp(2),
//     height: hp(10),
//     width: hp(10),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: wp(6),
//     borderWidth: 1,
//     borderColor: '#F0F0F0', // Add default border color
//   },
// });

// //make this component available to the app
// export default HomeScreen;

// // Inside your Directory component
// const Directory = props => {
//   const [search, setSearch] = useState('');
//   const [directory, setDirectory] = useState([
//     // Your initial data
//   ]);

//   // Other code...

//   // Update search state
//   const updateSearch = search => {
//     setSearch(search);
//   };

//   // Filter directory data based on search query
//   const filteredDirectory = directory.filter(item =>
//     item.title.toLowerCase().includes(search.toLowerCase())
//   );

//   // Render your FlatList with filteredDirectory
//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header... */}
//       <View style={styles.SearchContainer}>
//         <TouchableOpacity>
//           <Image source={Search} style={styles.headerImage} />
//         </TouchableOpacity>
//         <TextInput
//           placeholder="SEARCH DIRECTORY..."
//           placeholderTextColor={'rgba(177, 177, 177, 1)'}
//           style={styles.searchText}
//           onChangeText={updateSearch} // Call updateSearch when text changes
//           value={search} // Pass the search state as value to the input field
//         />
//       </View>

//       <ScrollView style={{marginTop: hp(-8)}}>
//         {/* Render FlatList with filtered data */}
//         <FlatList
//           showsVerticalScrollIndicator={false}
//           data={filteredDirectory}
//           renderItem={postItem}
//           keyExtractor={item => item.key}
//           style={{marginBottom: hp(2)}}
//         />
//       </ScrollView>

//       <FooterComponent title="Directory" />
//     </SafeAreaView>
//   );
// };

// // create a component
// const Directory = props => {
//   const [search, setSearch] = useState('');
//   const [profile, setProfile] = useState([]);
//   const [loading, setLoading] = useState(true); // State to manage loading
//   const [selectedCategory, setSelectedCategory] = useState(null); // State to manage selected category

//   const [category, setCategory] = useState([
//     // Your category data
//   ]);
//   const [popular, setPopular] = useState([
//     // Your popular data
//   ]);
//   const [directory, setDirectory] = useState([
//     // Your directory data
//   ]);

//   useEffect(() => {
//     getDirectory();
//     getDetail();
//     getBusinessCategory();
//   }, []);

//   // Your existing functions for fetching data

//   // Function to filter directory based on selected category
//   const filterDirectoryByCategory = categoryName => {
//     if (!categoryName) {
//       setDirectory([...directory]); // If no category selected, show all directory items
//     } else {
//       const filteredDirectory = directory.filter(item =>
//         item.categories.includes(categoryName)
//       );
//       setDirectory(filteredDirectory);
//     }
//   };

//   // Function to handle category selection
//   const handleCategorySelection = categoryName => {
//     setSelectedCategory(categoryName);
//     filterDirectoryByCategory(categoryName);
//   };

//   const categoryItem = ({ item }) => {
//     return (
//       <TouchableOpacity
//         onPress={() => handleCategorySelection(item.title)}
//         style={{ marginHorizontal: wp(2) }}>
//         {/* Your category item UI */}
//       </TouchableOpacity>
//     );
//   };

//   // Your existing renderItem functions

//   return (
//     // Your existing JSX
//   );
// };

// import React, { useState } from 'react';
// import { View, Image, TouchableOpacity, Text } from 'react-native';

// const DropdownComponent = () => {
//   const [dropdownVisible, setDropdownVisible] = useState(false);

//   const toggleDropdown = () => {
//     setDropdownVisible(!dropdownVisible);
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <TouchableOpacity onPress={toggleDropdown}>
//         <Image
//           source={require('./path/to/your/image.png')}
//           style={{ width: 50, height: 50 }}
//         />
//       </TouchableOpacity>
//       {dropdownVisible && (
//         <View style={{ marginTop: 10 }}>
//           <Text>Dropdown Content Here</Text>
//         </View>
//       )}
//     </View>
//   );
// };

// export default DropdownComponent;

//                                               Image in 64

// const handleSubmit = async () => {
//   const newErrors = {};
//   let foundError = false;

//   for (let key in inputs) {
//     if (!inputs[key]?.toString()?.trim()) {
//       newErrors[key] = true;
//       foundError = true;
//     }
//   }

//   setError(newErrors);
//   if (foundError) return; // Prevent navigation if there are errors

//   // Convert all uploaded images to base64
//   const base64Images = [];
//   for (let i = 0; i < businessImage.length; i++) {
//     const response = await fetch(businessImage[i]);
//     const blob = await response.blob();
//     const base64 = await new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.onloadend = () => resolve(reader.result);
//       reader.onerror = reject;
//       reader.readAsDataURL(blob);
//     });
//     base64Images.push(base64);
//   }

//   // preparing params
//   const params = {
//     business_name: inputs.businessName,
//     owner_name: inputs.ownerName,
//     mobile: inputs.number,
//     business_category: inputs.selectedCategory,
//     country: inputs.selectedCountry,
//     email: inputs.email,
//     password: inputs.password,
//     address: inputs.address,
//     business_description: inputs.description,
//     offer: inputs.offer,
//     profile: 'data:image/jpeg;base64,' + profilePicture,
//     facebook: facebook,
//     instagram: instagram,
//     tiktok: tiktok,
//     linkedIn: linkedin,
//     website: website,
//     'business_image[]': base64Images,
//   };

//   setLoading(true);
//   makeRequest('business_register', params, true)
//     .then(async result => {
//       setLoading(false);
//       props.navigation.navigate('OtpScreen', { eMail: email });
//     })
//     .catch(e => {
//       setLoading(false);
//       console.log('error', e);
//     });
// };

//import liraries
// import React, {Component, useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import {SafeAreaView} from 'react-native-safe-area-context';

// //images
// import backgroundDesign_1 from '../provider/local_Image_Provider/png/backgroundDesign_1.png';
// import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
// import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
// import globe from '../provider/local_Image_Provider/png/globe.png';
// import {useIsFocused} from '@react-navigation/native';
// import { async_keys, getData } from '../api/UserPreference';

// // create a component
// const HomeScreen = props => {
//   const [profile, setProfile] = useState([]);

//   const focus = useIsFocused();
//   useEffect(() => {
//     if (focus) {
//       getData(async_keys.user_detail)
//         .then(detail => setProfile(detail))
//         .catch(e => console.log(e));
//     }
//   }, [focus]);

//   return (
//     <SafeAreaView style={styles.container}>
//       <Image
//         source={backgroundDesign_1}
//         style={{height: hp(25), aspectRatio: 1 / 1, alignSelf: 'flex-end'}}
//       />

//       {/* Header.... */}
//       <View
//         style={{
//           position: 'absolute',
//           flex: 1,
//           width: '100%',
//           paddingVertical: hp(2),
//         }}>
//         <View
//           style={{
//             paddingHorizontal: hp(3),
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//           }}>
//           <Text
//             style={{
//               color: '#D60B52',
//               fontSize: wp(4.5),
//               fontWeight: '500',
//               // fontStyle: 'italic',
//               fontFamily: 'Lobster-Regular',
//             }}>
//             Hey {profile.first_name}, how are you?
//           </Text>

//           <View style={{flexDirection: 'row'}}>
//             {profile.profile === null ? (
//               <Image
//                 source={businessProfile}
//                 style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
//               />
//             ) : (
//               <Image
//                 source={{uri: profile.profile}}
//                 style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
//               />
//             )}

//             <TouchableOpacity
//             // onPress={toggleDropdown}
//             >
//               <Image
//                 source={globe}
//                 style={{height: hp(6), width: hp(6), marginLeft: wp(2)}}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>

//         <Image
//           source={Design_3}
//           resizeMode="center"
//           style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
//         />
//       </View>
//     </SafeAreaView>
//   );
// };

// // define your styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   categoryContainer: {
//     paddingVertical: hp(2),
//     height: hp(11),
//     width: hp(11),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: wp(6),
//   },
//   categoryIcon: {
//     height: hp(4),
//     width: hp(4),
//     alignSelf: 'center',
//     tintColor: '#706F6F',
//     marginBottom: hp(4),
//   },
//   categoryName: {
//     color: '#706F6F',
//   },
// });

// //make this component available to the app
// export default HomeScreen;

//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {SafeAreaView} from 'react-native-safe-area-context';

//images
import backgroundDesign_1 from '../provider/local_Image_Provider/png/backgroundDesign_1.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import globe from '../provider/local_Image_Provider/png/globe.png';
import {useIsFocused} from '@react-navigation/native';
import {async_keys, getData} from '../api/UserPreference';

// create a component
const HomeScreen = props => {
  const [profile, setProfile] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const focus = useIsFocused();
  useEffect(() => {
    if (focus) {
      getData(async_keys.user_detail)
        .then(detail => setProfile(detail))
        .catch(e => console.log(e));
    }
  }, [focus]);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={backgroundDesign_1}
        style={{height: hp(25), aspectRatio: 1 / 1, alignSelf: 'flex-end'}}
      />

      {/* Header.... */}
      <View
        style={{
          position: 'absolute',
          flex: 1,
          width: '100%',
          paddingVertical: hp(2),
        }}>
        <View
          style={{
            paddingHorizontal: hp(3),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#D60B52',
              fontSize: wp(4.5),
              fontWeight: '500',
              // fontStyle: 'italic',
              fontFamily: 'Lobster-Regular',
            }}>
            Hey {profile.first_name}, how are you?
          </Text>

          <View style={{flexDirection: 'row'}}>
            {profile.profile === null ? (
              <Image
                source={businessProfile}
                style={{
                  height: hp(6),
                  width: hp(6),
                  borderRadius: wp(100),
                }}
              />
            ) : (
              <Image
                source={{uri: profile.profile}}
                style={{
                  height: hp(6),
                  width: hp(6),
                  borderRadius: wp(100),
                }}
              />
            )}

            <TouchableOpacity onPress={toggleDropdown}>
              <Image
                source={globe}
                style={{height: hp(6), width: hp(6), marginLeft: wp(2)}}
              />
            </TouchableOpacity>
          </View>
        </View>

        <Image
          source={Design_3}
          resizeMode="center"
          style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
        />
      </View>

      {isDropdownVisible && (
        // Render your dropdown component here
        <View style={styles.dropdown}>
          {/* Dropdown content goes here */}
          <Text>Dropdown Content</Text>
          <Text>Dropdown </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  categoryContainer: {
    paddingVertical: hp(2),
    height: hp(11),
    width: hp(11),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(6),
  },
  categoryIcon: {
    height: hp(4),
    width: hp(4),
    alignSelf: 'center',
    tintColor: '#706F6F',
    marginBottom: hp(4),
  },
  categoryName: {
    color: '#706F6F',
  },
  dropdown: {
    position: 'absolute',
    top: hp(10), // Adjust this value to position the dropdown as needed
    right: wp(2), // Adjust this value to position the dropdown as needed
    backgroundColor: '#fff',
    padding: hp(2),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#ccc',
    elevation: 5,
  },
});

//make this component available to the app
export default HomeScreen;
