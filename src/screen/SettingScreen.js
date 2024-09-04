/* eslint-disable react-native/no-inline-styles */
//import liraries
import React, {Component, useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Switch,
  ScrollView,
  TextInput,
  ToastAndroid,
  Platform,
} from 'react-native';
import AuthHeader from '../component/AuthHeader';
import FooterComponent from '../component/FooterComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import arrowIcon from '../provider/local_Image_Provider/png/arrowIcon.png';
import SubmitButton from '../component/SubmitButton';
import {AuthContext} from '../provider/Context';
import {async_keys, clearData, getData} from '../api/UserPreference';
import {makeRequest} from '../api/ApiInfo';

import question from '../provider/local_Image_Provider/png/question.png';
import editIcon from '../provider/local_Image_Provider/png/editIcon.png';
import changeRoleIcon from '../provider/local_Image_Provider/png/changeRoleIcon.png';
import notificationIcon from '../provider/local_Image_Provider/png/notificationIcon.png';

import {useIsFocused} from '@react-navigation/native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {FlatList} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AppLoader from '../component/AppLoader';
import {SafeAreaView} from 'react-native-safe-area-context';
import abouticon from '../provider/local_Image_Provider/png/abouticon.png';
import termsandconditions from '../provider/local_Image_Provider/png/termsandcondition.png';
import privacypolicy from '../provider/local_Image_Provider/png/privacypolicy.png';
import manageoffer from '../provider/local_Image_Provider/png/manageoffer.png';
import deleteicon from '../provider/local_Image_Provider/png/deleteicon.png';

// create a component
const Setting = props => {
  const {setMainRoute} = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  console.log('pp', profile);
  const [isEnabled, setIsEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [manageModal, setManageModal] = useState(false);
  const [offer, setOffer] = useState('');
  const [loader, setLoader] = useState(false);

  console.log('oo', offer);

  const focus = useIsFocused();

  const handleManageChange = text => {
    setOffer(text);
  };

  const toggleSwitch = () => {
    handlerole();
    setIsEnabled(previousState => !previousState);
  };

  useEffect(() => {
    if (focus) {
      getDetail();
    }
  }, [focus]);

  const getDetail = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('get_profile');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setProfile(Data);
          console.log('there is whole data ', Data);
          if (Data?.role === '2') {
            setIsEnabled(true);
          } else if (Data?.role === '3') {
            setIsEnabled(false);
          }
          setLoading(false);
        }
      }
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  const onLogout = async () => {
    try {
      Alert.alert(
        'Logout',
        'Are you sure, you want to logout?',
        [
          {text: 'NO', style: 'cancel'},
          {
            text: 'YES',
            onPress: async () => {
              //   setLoader(true);
              await clearData();
              //   setLoader(false);
              setMainRoute('LogoutStack');
            },
          },
        ],
        {
          cancelable: false,
        },
      );
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleProfile = () => {
    if (profile?.role === '2') {
      props.navigation.navigate('BusinessProfile');
    } else {
      props.navigation.navigate('EditUserProfile');
    }
  };

  const handleTerm = () => {
    props.navigation.navigate('Terms');
  };
  const handlePrivacy = () => {
    props.navigation.navigate('PrivacyPolicy');
  };
  const handleAbout = () => {
    props.navigation.navigate('About');
  };
  const handleHelp = () => {
    props.navigation.navigate('Help');
  };

  // if (profile?.role === '2') {
  //   setIsEnabled(true);
  // }

  const handlerole = () => {
    props.navigation.navigate('ChangeToBusinessProfile');
  };

  const handleSubmit = async () => {
    const params = {
      offer: offer,
    };
    setLoader(true);

    makeRequest('edit_profile', params, true)
      .then(result => {
        setLoader(false);
        const {Status} = result;
        if (Status === true) {
          setManageModal(false);
          ToastAndroid.showWithGravity(
            'Done',
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
          );
          setOffer('');
          getDetail();
        }
      })
      .catch(er => {
        ToastAndroid.showWithGravity(
          'Something went wrong! Please try again.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
        );
        setLoader(false);
      });
  };

  //  if (isEnabled === true) {
  //     props.navigation.navigate('ChangeToBusinessProfile');
  //   } else {
  //     null
  //   }

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2)}}>
      <ShimmerPlaceholder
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
      <View style={{flexDirection: 'row'}}>
        <View>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={{
              aspectRatio: 1 / 1,
              height: hp(15),
              borderRadius: wp(100),
              marginBottom: hp(2),
            }}
            autoRun={true}
            visible={false}
          />
        </View>
        <View style={{justifyContent: 'center', marginLeft: wp(2)}}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={{
              width: '40%',
              height: hp(5),
            }}
            autoRun={true}
            visible={false}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={{
              width: '40%',
              height: hp(5),
              marginTop: hp(2),
            }}
            autoRun={true}
            visible={false}
          />
        </View>
      </View>

      <FlatList
        data={[1, 2, 3, 4]}
        showsVerticalScrollIndicator={false}
        renderItem={() => (
          <View style={{marginVertical: hp(2)}}>
            <ShimmerPlaceholder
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

      <ShimmerPlaceholder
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
    <SafeAreaView style={styles.container}>
      <AuthHeader title="Settings" />
      <AppLoader loading={loader} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: hp(2)}}
        style={{
          marginHorizontal: wp(6),
          flex: 1,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View style={{marginBottom: hp(2)}}>
            <Image
              source={{uri: profile?.profile}}
              resizeMode="cover"
              style={{
                height: hp(12),
                aspectRatio: 1 / 1,
                borderRadius: wp(100),
              }}
            />
          </View>
          <View style={{marginLeft: wp(4)}}>
            <Text
              style={{
                color: '#D60B52',
                fontSize: wp(4.5),
                textTransform: 'uppercase',
              }}>
              {profile?.first_name}
            </Text>
            <Text
              style={{
                color: '#8F959D',
                fontSize: wp(4),
                marginTop: hp(0.5),
                fontStyle: 'italic',
                fontFamily: 'Poppins-Italic',
              }}>
              {profile?.role === '3' ? profile.email : profile.business_name}
            </Text>
          </View>
        </View>

        <View style={{marginTop: hp(2)}}>
          <TouchableOpacity
            onPress={handleProfile}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={editIcon} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Edit Profile
              </Text>
            </View>
            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                tintColor= '#D60B52'
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                }}
              />
            </View>
          </TouchableOpacity>

          {profile?.role === '2' ? (
            <TouchableOpacity
              onPress={() => {
                if (manageModal === false) {
                  setManageModal(true);
                } else {
                  setManageModal(false);
                  setOffer('');
                }
              }}
              style={{
                marginHorizontal: wp(3),
                marginBottom: manageModal === false ? hp(4) : hp(1),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={manageoffer}
                  style={{height: hp(3), width: hp(3)}}
                />
                <Text
                  style={{
                    color: '#706F6F',
                    textTransform: 'uppercase',
                    marginLeft: wp(2),
                    alignSelf: 'center',
                  }}>
                  Manage Offers
                </Text>
              </View>
              <View>
                {manageModal === true ? (
                  <View
                    style={{
                      backgroundColor: '#D60B52',
                      borderRadius: wp(100),
                      height: hp(3),
                      aspectRatio: 1 / 1,
                      alignItems: 'center',
                      alignSelf: 'center',
                      justifyContent: 'center',
                    }}>
                    <Text style={{color: '#fff', alignSelf: 'center'}}>x</Text>
                  </View>
                ) : (
                  <Image
                    source={arrowIcon}
                    resizeMode="cover"
                          tintColor= '#D60B52'
                    style={{
                      height: hp(2.5),
                      aspectRatio: 1 / 1,
                      borderRadius: wp(100),
                    }}
                  />
                )}
              </View>
            </TouchableOpacity>
          ) : null}

          {manageModal == true && (
            <View
              style={{
                marginHorizontal: wp(4),
                backgroundColor: '#fff',
                borderColor: '#ededed',
                borderWidth: 1,
                marginBottom: hp(2),
                // paddingBottom: hp(3),
                borderRadius: hp(1),
                justifyContent: 'space-between',
                elevation: 3,
                // height: hp(9),
              }}>
              <View
                style={{
                  backgroundColor: '#fefefd',

                  // borderWidth: 1,
                  marginTop: hp(1.5),

                  // flexDirection: 'row',
                  // alignItems: 'center',
                  justifyContent: 'space-between',
                  // height: hp(7),
                  marginHorizontal: wp(3),
                }}>
                <View style={{flexDirection: 'row', flex: 1}}>
                  <Text style={{marginBottom: hp(1.5), color: '#000'}}>
                    Current Offer :-{' '}
                  </Text>
                  <View style={{flex: 1}}>
                    <Text style={{marginBottom: hp(1.5), color: '#000'}}>
                      {profile?.offer}
                    </Text>
                  </View>
                </View>

                <TextInput
                  placeholder="Offer"
                  placeholderTextColor="rgba(0,0,0,0.5"
                  value={offer}
                  // maxLength={32345}
                  onChangeText={text => handleManageChange(text)}
                  // style={{
                  //   flex: 1,
                  //   color: '#000',
                  //   // fontFamily: Font.FontRegular,
                  //   fontSize: wp(3.5),
                  //   borderWidth: 1,
                  //   borderColor: '#ddd',
                  //   borderRadius: hp(1),
                  //   paddingHorizontal: wp(3),
                  // }}
                  style={Platform.select({
                    ios: {
                      flex: 1,
                      color: '#000',
                      // fontFamily: Font.FontRegular,
                      fontSize: wp(3.5),
                      borderWidth: 1,
                      borderColor: '#ddd',
                      borderRadius: hp(1),
                      paddingHorizontal: wp(3),
                      paddingVertical: hp(2),
                    },
                    android: {
                      flex: 1,
                      color: '#000',
                      // fontFamily: Font.FontRegular,
                      fontSize: wp(3.5),
                      borderWidth: 1,
                      borderColor: '#ddd',
                      borderRadius: hp(1),
                      paddingHorizontal: wp(3),
                    },
                  })}
                />
              </View>

              {/* <TouchableOpacity
                onPress={handleSubmit}
                style={{
                  // backgroundColor: color_font.colors.white,
                  alignItems: 'center',
                  paddingVertical: hp(1.5),
                  borderRadius: wp(100),
                  marginHorizontal: wp(4),
                  marginVertical: hp(1),
                  borderWidth: 1,
                  // borderColor: color_font.colors.red,
                }}>
                <Text
                  style={
                    {
                      // color: color_font.colors.red,
                      // fontFamily: color_font.fonts.roboto_Medium,
                    }
                  }>
                  Manage Offers
                </Text>
              </TouchableOpacity> */}
              <View style={{marginBottom: hp(1.5)}}>
                <SubmitButton title="Manage Offers" onPress={handleSubmit} />
              </View>
            </View>
          )}
          {/* <View 
          style={{
                marginHorizontal: wp(4),
                backgroundColor: '#fff',
                borderColor: '#ededed',
                borderWidth: 1,
                marginVertical: hp(1),
                // paddingBottom: hp(3),
                borderRadius: hp(1),

                justifyContent: 'space-between',
                // height: hp(9),
              }}>
                <TouchableOpacity
              style={{
                marginHorizontal: wp(3),
                marginBottom: hp(4),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={{flexDirection: 'row'}}>
                <Image
                  source={editIcon}
                  style={{height: hp(3), width: hp(3)}}
                />
                <Text
                  style={{
                    color: '#706F6F',
                    textTransform: 'uppercase',
                    marginLeft: wp(2),
                  }}>
                  Manage Offers
                </Text>
              </View>
              <View>
                <Image
                  source={arrowIcon}
                  resizeMode="cover"
                  style={{
                    height: hp(2.5),
                    aspectRatio: 1 / 1,
                    borderRadius: wp(100),
                  }}
                />
              </View>
            </TouchableOpacity>
            <View
              style={{
                backgroundColor: '#fefefd',
                borderColor: '#ddd',
                borderWidth: 1,
                marginVertical: hp(1.5),
                paddingHorizontal: wp(3),
                borderRadius: hp(1),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: hp(7),
                marginHorizontal: wp(3),
              }}>
              <TextInput
                placeholder="Enter Your UPI"
                placeholderTextColor="#000"
                // value={upi}
                // maxLength={32345}
                // onChangeText={text => handleUpiChange(text)}
                style={{
                  flex: 1,
                  color: '#000',
                  // fontFamily: Font.FontRegular,
                  fontSize: wp(4),
                }}
              />
            </View>
            <TouchableOpacity
              // onPress={() => {
              //   setCheckUpi(!checkUpi);
              //   handleSave();
              //   getUpi();
              // }}
              style={{
                // backgroundColor: color_font.colors.white,
                alignItems: 'center',
                paddingVertical: hp(1.5),
                borderRadius: wp(100),
                marginHorizontal: wp(4),
                marginVertical: hp(1),
                borderWidth: 1,
                // borderColor: color_font.colors.red,
              }}>
              <Text
                style={
                  {
                    // color: color_font.colors.red,
                    // fontFamily: color_font.fonts.roboto_Medium,
                  }
                }>
                Add UPI Id
              </Text>
            </TouchableOpacity>
          </View> */}

          {profile.role === '4' ? (
            <View
              style={{
                marginHorizontal: wp(3),
                marginBottom: hp(4),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={changeRoleIcon}
                  style={{height: hp(3), width: hp(3), tintColor: 'grey'}}
                />
                <Text
                  style={{
                    color: '#706F6F',
                    textTransform: 'uppercase',
                    marginLeft: wp(2),
                    alignSelf: 'center',
                  }}>
                  Change to Business Profile
                </Text>
              </View>

              <View
                style={{
                  borderRadius: wp(100),
                  backgroundColor: 'grey',
                }}>
                <Switch
                  disabled={true}
                  trackColor={{false: 'grey', true: 'grey'}}
                  thumbColor={isEnabled ? 'grey' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  // onValueChange={toggleSwitch}
                  value={true}
                />
              </View>
            </View>
          ) : (
            <View
              disabled={profile.role === '2'}
              // onPress={toggleSwitch}
              style={{
                marginHorizontal: wp(3),
                marginBottom: hp(4),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={changeRoleIcon}
                  style={{height: hp(3), width: hp(3)}}
                />
                <Text
                  style={{
                    color: '#706F6F',
                    textTransform: 'uppercase',
                    marginLeft: wp(2),
                    alignSelf: 'center',
                  }}>
                  Change to Business Profile
                </Text>
              </View>

              <View
                style={{
                  borderRadius: wp(100),
                  backgroundColor: isEnabled === false ? '#D90E55' : '#48BA68',
                }}>
                <Switch
                  disabled={profile.role === '2'}
                  trackColor={{false: '#D90E55', true: '#48BA68'}}
                  thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={toggleSwitch}
                  value={isEnabled}
                />
              </View>
            </View>
          )}

          {/* <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={notificationIcon}
                style={{height: hp(3), width: hp(3)}}
              />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Notification
              </Text>
            </View>
            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                }}
              />
            </View>
          </View> */}
          <TouchableOpacity
            onPress={handleAbout}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={abouticon} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                  
                }}>
                About Weunite
              </Text>
            </View>
            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                tintColor= '#D60B52'
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                }}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={handleHelp}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
              
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={question} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Help
              </Text>
            </View>
            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  tintColor: '#D60B52',
                }}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleTerm}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={termsandconditions} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Terms & Conditions
              </Text>
            </View>

            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  tintColor: '#D60B52',
                }}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onLogout}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={deleteicon} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Delete Account
              </Text>
            </View>

            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  tintColor: '#D60B52',
                }}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePrivacy}
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(2),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={privacypolicy} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                  alignSelf: 'center',
                }}>
                Privacy Policy
              </Text>
            </View>
            <View>
              <Image
                source={arrowIcon}
                resizeMode="cover"
                style={{
                  height: hp(2.5),
                  aspectRatio: 1 / 1,
                  borderRadius: wp(100),
                  tintColor: '#D60B52',
                }}
              />
            </View>
          </TouchableOpacity>

          <SubmitButton title="Logout" onPress={onLogout} />
        </View>
      </ScrollView>

      <FooterComponent title="Profile" />
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  switchButton: {
    // borderWidth: 1,
    borderRadius: wp(100),
  },
});

//make this component available to the app
export default Setting;
