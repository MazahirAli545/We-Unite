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

// create a component
const Setting = props => {
  const {setMainRoute} = useContext(AuthContext);
  const [profile, setProfile] = useState([]);
  const [isEnabled, setIsEnabled] = useState(false);

  const focus = useIsFocused();

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);
  };

  useEffect(() => {
    if (focus) {
      getData(async_keys.user_detail)
        .then(detail => setProfile(detail))
        .catch(e => console.log(e));
    }
  }, [focus]);

  // const getDetail = async () => {
  //   try {
  //     const response = await makeRequest('get_profile');

  //     if (response) {
  //       const {Status, Data} = response;

  //       if (Status === true) {
  //         setProfile(Data);
  //       }
  //     }
  //   } catch (error) {
  //     console.log(error.message);
  //   }
  // };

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
    props.navigation.navigate('Profile');
  };

  if (profile?.role === '2') {
    setIsEnabled(true);
  }

  const handlerole = () => {
    props.navigation.navigate('ChangeToBusinessProfile');
  };

  //  if (isEnabled === true) {
  //     props.navigation.navigate('ChangeToBusinessProfile');
  //   } else {
  //     null
  //   }

  return (
    <View style={styles.container}>
      <AuthHeader title="Settings" />
      <View
        style={{
          marginHorizontal: wp(6),
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View style={{marginBottom: hp(2)}}>
            <Image
              source={{uri: profile.profile}}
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
              {profile.first_name}
            </Text>
            <Text
              style={{
                color: '#8F959D',
                fontSize: wp(4),
                marginTop: hp(0.5),
                fontStyle: 'italic',
              }}>
              {profile?.address}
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
            <View style={{flexDirection: 'row'}}>
              <Image source={editIcon} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                }}>
                Edit Profile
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
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image source={editIcon} style={{height: hp(3), width: hp(3)}} />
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
          </View>
          <TouchableOpacity
         
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={changeRoleIcon}
                style={{height: hp(3), width: hp(3)}}
              />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                }}>
                Change to Business Profile
              </Text>
            </View>
            <TouchableOpacity
                onPress={handlerole}
              style={[
                styles.switchButton,
                {backgroundColor: isEnabled === false ? '#D90E55' : '#48BA68'},
              ]}>
              <Switch
                trackColor={{false: '#D90E55', true: '#48BA68'}}
                thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleSwitch}
                value={isEnabled}
              />
            </TouchableOpacity>
          </TouchableOpacity>
          <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={notificationIcon}
                style={{height: hp(3), width: hp(3)}}
              />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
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
          </View>
          <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image source={editIcon} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
                }}>
                About Weunite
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
          </View>
          <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image source={question} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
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
          </View>
          <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(4),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image source={question} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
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
          </View>
          <View
            style={{
              marginHorizontal: wp(3),
              marginBottom: hp(2),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row'}}>
              <Image source={question} style={{height: hp(3), width: hp(3)}} />
              <Text
                style={{
                  color: '#706F6F',
                  textTransform: 'uppercase',
                  marginLeft: wp(2),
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
          </View>

          <SubmitButton title="Logout" onPress={onLogout} />
        </View>
      </View>

      <View
        style={{
          // marginTop: hp(1),
          // paddingTop: hp(2),
          elevation: 3,
          borderTopWidth: 0.5,
          borderColor: '#fff',
        }}>
        <FooterComponent title="Profile" />
      </View>
    </View>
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
