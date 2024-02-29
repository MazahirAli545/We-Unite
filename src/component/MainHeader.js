//import liraries
import React, {Component, useState} from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import globe from '../provider/local_Image_Provider/png/globe.png';
import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';

// create a component
const MyComponent = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          position: 'absolute',
          flex: 1,
          width: '100%',
          paddingVertical: hp(2),
        }}>
        <View
          style={{
            // borderWidth: 1,
            // marginHorizontal: wp(2),
            paddingHorizontal: hp(3),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          {/* <AuthHeader title="Home" /> */}
          <Text
            style={{
              color: '#D60B52',
              fontSize: wp(4.5),
              fontWeight: '500',
              fontStyle: 'italic',
            }}>
            Hey Eliana, how are you?
          </Text>

          <View style={{flexDirection: 'row'}}>
            <View style={{backgroundColor: '#fff'}}>
              <Image
                source={businessProfile}
                style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
              />
            </View>

            <Image
              source={globe}
              style={{height: hp(6), width: hp(6), marginLeft: wp(2)}}
            />
          </View>
        </View>

        <Image
          source={Design_3}
          resizeMode="center"
          style={{width: '30%', alignSelf: 'center', marginTop: hp(-1)}}
        />
      </View>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

//make this component available to the app
export default MyComponent;
