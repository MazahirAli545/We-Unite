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
const RedeemScreen = props => {
  const [profile, setProfile] = useState([]);

  // const handleEdit = () => {
  //   props.navigation.navigate('EditUserProfile');
  // };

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
        Redeem
      </Text>
      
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
export default RedeemScreen;
