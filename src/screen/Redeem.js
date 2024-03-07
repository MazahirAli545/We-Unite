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
import redeem from '../provider/local_Image_Provider/png/redeem.png';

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
      <View style={{justifyContent: 'center', flex: 1}}>
        <View
          style={{
            justifyContent: 'center',
            backgroundColor: '#F9F9F9',
            marginHorizontal: wp(15),
            // borderWidth: 1,
            elevation: 5,
            padding: hp(3),
            borderRadius: wp(4)
          }}>
          <View style={{alignItems: 'center'}}>
            <Image
              source={redeem}
              style={{height: hp(25), width: hp(35), alignSelf: 'center'}}
            />
            <Text
            style={{
              color: '#D90E55',
              fontSize: wp(6),
              marginTop: wp(12),
              fontWeight: '500',
              fontFamily: 'Lobster-Regular'
            }}>
              Business Name
              {/* {Events?.name} */}
          </Text>
            <Text
            style={{
              color: '#D90E55',
              fontSize: wp(4),
              marginTop: wp(2),
            
            }}>
              20% Off Clothing in store
              {/* {Events?.name} */}
          </Text>
            <Text
            style={{
              color: '#6C3082',
              fontSize: wp(4),
              marginTop: wp(2),
              fontWeight: '500',
            }}>
              ABCD1111111020DFE
              {/* {Events?.name} */}
          </Text>
          </View>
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
export default RedeemScreen;
