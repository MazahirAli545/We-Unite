//import liraries
import React, {Component, useState} from 'react';
import {View, Text, StyleSheet, ImageBackground, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SubmitButton from '../component/SubmitButton';

//images
import BackgroundImage_1 from '../provider/local_Image_Provider/png/BackgroundImage_1.png';
import confirm from '../provider/local_Image_Provider/png/confirm.png';

// create a component
const CreatePassword = props => {
  const check = props.route?.params?.convert;

  return (
    <ImageBackground
      source={BackgroundImage_1}
      resizeMode="cover"
      style={styles.container}>
      <View
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          flex: 1,
          justifyContent: 'center',
        }}>
        <Image
          source={confirm}
          resizeMode="center"
          style={{height: hp(25), alignSelf: 'center', marginBottom: hp(2)}}
        />
        <Text
          style={{
            alignSelf: 'center',
            fontSize: wp(5),
            color: '#000',
            marginHorizontal: wp(7),
            textAlign: 'center',
          }}>
          Password Changed
        </Text>
        <Text
          style={{
            alignSelf: 'center',
            fontSize: wp(3.5),
            color: '#000',
            marginTop: hp(2),
            textAlign: 'center',
            marginHorizontal: wp(7),
          }}>
            You have successfully create new password.
        </Text>

        <SubmitButton
          // title="BACK TO SIGN IN"
          title='BACK TO SIGN IN'
          style={{marginTop: hp(15)}}
          onPress={() => props.navigation.navigate('SignIn')}
        />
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
});

//make this component available to the app
export default CreatePassword;
