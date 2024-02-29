//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

//images
import profileBackground from '../provider/local_Image_Provider/png/profileBackground.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import logo from '../provider/local_Image_Provider/png/logo.png';

import SubmitButton from '../component/SubmitButton';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';

// create a component
const Onboarding = props => {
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

  const handleEdit = () => {
    props.navigation.navigate('EditUserProfile');
  };

  return (
    <ImageBackground
      source={profileBackground}
      resizeMode="cover"
      style={styles.container}>
      <AuthHeader title="Profile" />
      <Text
        style={{
          color: '#fff',
          alignSelf: 'center',
          fontSize: wp(6),
          position: 'absolute',
          marginVertical: hp(2),
          textTransform: 'uppercase',
        }}>
        Profile
      </Text>
      <View>
        {profile.image === null ? (
          <Image
            source={businessProfile}
            resizeMode="cover"
            style={{
              height: hp(20),
              aspectRatio: 1 / 1,
              borderRadius: wp(100),
              borderColor: '#D60B52',
              borderWidth: 2,
              alignSelf: 'center',
            }}
          />
        ) : (
          <Image
            source={{uri: profile.image}}
            resizeMode="cover"
            style={{
              height: hp(20),
              aspectRatio: 1 / 1,
              borderRadius: wp(100),
              borderColor: '#D60B52',
              borderWidth: 2,
              alignSelf: 'center',
            }}
          />
        )}
      </View>

      <View style={{marginHorizontal: wp(6), marginTop: hp(2)}}>
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: wp(4),
            paddingVertical: hp(1.5),
            borderRadius: wp(10),
            marginVertical: hp(1.5),
          }}>
          <Text style={{textTransform: 'uppercase', color: '#D60B52'}}>
            {/* Arbaz Jalmani */}
            {profile.first_name} {profile.last_name}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: wp(4),
            paddingVertical: hp(1.5),
            borderRadius: wp(10),
            marginVertical: hp(1.5),
          }}>
          <Text style={{textTransform: 'uppercase', color: '#D60B52'}}>
            {profile.email}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: wp(4),
            paddingVertical: hp(1.5),
            borderRadius: wp(10),
            marginVertical: hp(1.5),
          }}>
          <Text style={{textTransform: 'uppercase', color: '#D60B52'}}>
            {profile.mobile}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: wp(4),
            paddingVertical: hp(1.5),
            borderRadius: wp(10),
            marginVertical: hp(1.5),
          }}>
          {profile?.dob ? (
            <Text style={{textTransform: 'uppercase', color: '#D60B52'}}>
              {profile?.dob}
            </Text>
          ) : (
            <Text style={{textTransform: 'uppercase', color: '#D60B52'}}>
              Date of birth
            </Text>
          )}
        </View>
        <View style={{marginTop: hp(2)}}>
          <SubmitButton title="Edit Profile" onPress={handleEdit} />
        </View>
      </View>
    </ImageBackground>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    // flexDirection: 'column-reverse'
  },
});

//make this component available to the app
export default Onboarding;
