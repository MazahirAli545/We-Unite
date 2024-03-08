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

const TabView = props => {
  const navigation = useNavigation();
  const {title} = props;

  return (
    <View style={styles.container}>
      <Svg
        style={{position: 'absolute', bottom: 0}}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="66"
        viewBox="0 0 346 60">
        {/* <Path
          d="M788.5,526.5h346.6V456.446H998.24v2.372l-.344.941v.785h0v1.648l-.392.628v1.648l-.392.706v.941l-.392,1.02-.549,1.961-1.255,2.589-1.334,2.668-2.118,3.217-2.9,3.452-2.668,2.668-2.746,2.04-3.138,1.961-3.374,1.726-3.3,1.255-3.609,1.02-4,.706h-8.395l-.941-.314-2.589-.392-3.531-1.02-2.432-.941-2.668-1.255-3.138-1.8-3.3-2.589-2.746-2.432-2.2-2.511-2.511-3.374-2.275-4.08-1.726-4.237-1.1-4.629-.628-3.452v-3.3l-137.01.372Z"
          transform="translate(-788.5 -456.071)"
          fill={'#f1f1f1'}
        /> */}
      </Svg>

      <TouchableOpacity
        style={{alignItems: 'center'}}
        onPress={() => navigation.navigate('Home')}
        >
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
              color: title === 'Home' ? '#D60B52' : '#929291',
              fontFamily: title === 'Home' ? 'Roboto-Bold' : 'Roboto-Regular',
            },
          ]}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{alignItems: 'center'}}
        onPress={() => navigation.navigate('Directory')}
        >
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
              color: title === 'Directory' ? '#D60B52' : '#929291',
              fontFamily:
                title === 'Directory' ? 'Roboto-Bold' : 'Roboto-Regular',
            },
          ]}>
          Directory
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{alignItems: 'center',}}
        onPress={() => navigation.navigate('Events')}
        >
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
              color: title === 'Events' ? '#D60B52' : '#929291',
              fontFamily: title === 'Events' ? 'Roboto-Bold' : 'Roboto-Regular',
            },
          ]}>
          Events
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{alignItems: 'center'}}
        onPress={() => navigation.navigate('Setting')}
        >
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
              color: title === 'Profile' ? '#D60B52' : '#929291',
              fontFamily:
                title === 'Profile' ? 'Roboto-Bold' : 'Roboto-Regular',
            },
          ]}>
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(8),
    paddingVertical: wp(3),
    // marginHorizontal: wp(3),
  },
  iconStyle: {
    height: hp(3),
    // aspectRatio: 1 / 1,
    width: hp(2.5)
  },
  footerText: {
    fontSize: wp(3.5),
    marginVertical: hp(1)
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
