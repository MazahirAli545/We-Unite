/* eslint-disable prettier/prettier */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React, {useState} from 'react';
import {Text, View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {Svg, Path} from 'react-native-svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
// import {useNavigation} from '@react-navigation/native';
// import {withNavigation} from 'react-navigation';
import {CommonActions, useNavigation} from '@react-navigation/native';

// Icon
import Home from '../provider/local_Image_Provider/png/Home.png';
import Directory from '../provider/local_Image_Provider/png/Directory.png';
import Events from '../provider/local_Image_Provider/png/Events.png';
import Profile from '../provider/local_Image_Provider/png/Profile.png';
import LinearGradient from 'react-native-linear-gradient';
import abouticon from '../provider/local_Image_Provider/png/Aboutusimage.png';

const TabView = props => {
  const navigation = useNavigation();
  const {title} = props;

  return (
    <View>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        colors={['#FFF', '#FFF']}
        style={styles.container}>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => navigation.navigate('Home')}>
          <Image
            source={Home}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Home' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Home' ? '#D60B52' : '#D60B52',
                // fontFamily: title === 'Home' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Home' ? '400' : '400',
              },
            ]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => navigation.navigate('Directory')}>
          <Image
            source={Directory}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Directory' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Directory' ? '#D60B52' : '#D60B52',
                // fontFamily:
                // title === 'Directory' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Directory' ? '400' : '400',
              },
            ]}>
            Directory
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => navigation.navigate('Events')}>
          <Image
            source={Events}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Events' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Events' ? '#D60B52' : '#D60B52',
                // fontFamily:
                //   title === 'Events' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Events' ? '400' : '400',
              },
            ]}>
            Events
          </Text>
        </TouchableOpacity>

        

        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => navigation.navigate('Setting')}>
          <Image
            source={Profile}
            resizeMode="cover"
            style={[
              styles.iconStyle,
              {tintColor: title === 'Profile' ? '#D60B52' : '#929291'},
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'Profile' ? '#D60B52' : '#D60B52',
                fontFamily: 'Poppins-Regular',
                //   title === 'Profile' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'Profile' ? '400' : '400',
              },
            ]}>
            Profile
          </Text>
        </TouchableOpacity>

         {/* About Navigtion part */}

         <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => navigation.navigate('About')}>
          <Image
            source={abouticon}
            resizeMode="contain"
            style={[
              styles.iconStyle,
              // {tintColor: title === 'WE UNITE' ? '#D60B52' : '#929291'},
              {tintColor: title === 'About' ? '#D60B52' : '#929291'}
            ]}
          />

          <Text
            style={[
              styles.footerText,
              {
                color: title === 'About' ? '#D60B52' : '#D60B52',
                fontFamily: 'Poppins-Regular',
                //   title === 'Profile' ? 'Roboto-Bold' : 'Roboto-Regular',
                fontWeight: title === 'About' ? '400' : '400',
              },
            ]}>
            About
          </Text>
        </TouchableOpacity>


      </LinearGradient>
    </View>
  );
};

export default TabView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(5),
    paddingVertical: wp(0.8),
    elevation: 4,
    shadowColor: '#000',
    borderTopWidth: 0.3,
    borderTopColor: '#ccc',
  },
  iconStyle: {
    height: hp(3.4),
    aspectRatio: 1 / 1,
    marginTop: hp(1.3),
  },
  footerText: {
    fontSize: wp(3.7),
    marginBottom: hp(1),
  },
  footerContainer: {
    position: 'absolute',
    width: wp(100),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(8),
    // marginVertical: hp(1),
    bottom: 0,
  },
  footerNavigatorIcon: {
    height: hp(4),
    aspectRatio: 1 / 1,
  },
  footerMenuText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0c00f4',
  },
  footerMenuText1: {
    fontSize: 11,
    fontWeight: '700',
    color: '#929291',
  },
  //   inActiveTabButton: {
  //     alignItems: 'center',
  //     justifyContent: 'center',
  //     width: 62,
  //     height: 53,
  //     borderRadius: 7,
  //     marginLeft: 7,
  //   },
  activeTabButton: {
    alignItems: 'center',
    width: wp(20),
    height: hp(6),
    justifyContent: 'center',
    marginVertical: hp(1),
  },
  singleMenu: {
    alignItems: 'center',
  },
  homeContainer: {
    height: hp(8),
    width: wp(16),
    elevation: 5,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(20),
    bottom: hp(5),
  },
});
