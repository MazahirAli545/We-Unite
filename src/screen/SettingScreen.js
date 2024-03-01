//import liraries
import React, {Component, useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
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
import {clearData} from '../api/UserPreference';
import { makeRequest } from '../api/ApiInfo';

// create a component
const Setting = props => {
  const {setMainRoute} = useContext(AuthContext);
  const [profile, setProfile] = useState([]);

  useEffect(() => {
    getDetail();
  }, []);

  const getDetail = async () => {
    try {
      const response = await makeRequest('get_profile');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setProfile(Data);
        }
      }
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
    props.navigation.navigate('Profile');
  };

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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Edit Profile
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Manage Offers
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Change to Business Profile
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Notification
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              About
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Help
            </Text>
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
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Terms & Conditions
            </Text>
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
              marginBottom: hp(2),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={{color: '#706F6F', textTransform: 'uppercase'}}>
              Privacy Policy
            </Text>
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

          <SubmitButton title="Logout" onPress={onLogout} />
        </View>
      </View>

      <View
        style={{
          marginTop: hp(1),
          paddingTop: hp(2),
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
});

//make this component available to the app
export default Setting;
