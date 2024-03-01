//import liraries
import React, {Component, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import AuthHeader from '../component/AuthHeader';

import PostImage from '../provider/local_Image_Provider/png/Image.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import Design from '../provider/local_Image_Provider/png/Design.png';

// create a component
const DirectoryDetails = ({length}) => {
  const [category, setCategory] = useState([
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
    {
      id: 1,
      name: 'Festival Chinatown',
      date: '12 june',
      location: 'Pontianak, Indonesia',
      country: 'UAE',
      image: 'image_url',
    },
  ]);

  return (
    <View style={styles.container}>
      <AuthHeader title="Event Details" />

      <View
        activeOpacity={0.5}
        style={{marginHorizontal: hp(2), marginBottom: hp(1)}}>
        <Image
          source={homePostCard}
          style={{
            height: hp(35),
            aspectRatio: 1 / 1,
            marginVertical: hp(4.5),
            borderRadius: wp(4),
          }}
        />
        <View
          style={{
            position: 'absolute',
            marginTop: hp(3),
            marginLeft: wp(7),
            // marginHorizontal: wp(3),
          }}>
          <Image
            source={PostImage}
            style={{
              height: hp(38),
              aspectRatio: 0.9 / 1,
              borderRadius: wp(3),
            }}
          />

          <View style={{position: 'absolute', alignSelf: 'flex-end'}}>
            <View
              style={{
                backgroundColor: '#fff',
                paddingVertical: hp(3),
                paddingHorizontal: wp(4),
                alignItems: 'center',
                borderRadius: wp(100),
                marginHorizontal: wp(6),
                marginTop: hp(3),
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  color: '#6C3082',
                  textTransform: 'uppercase',
                }}>
                FEB
                {/* {category.date.length > 6 ? category.date.slice(3, 7) : category.date}{' '} */}
                {'\n'}
                <Text>
                  12
                  {/* {category.date.length > 6 ? category.date.slice(0, 3) : category.date} */}
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{marginHorizontal: wp(6)}}>

      <View style={styles.tabSection}>
          <TouchableOpacity
            style={{
              backgroundColor: '#fff',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: wp(100),
            }}
            // onPress={handleChangeTab}
            >
            <Text
              style={[
                styles.tabText,
                {
                  textAlign: 'justify',
                  fontWeight: selectedTab === 1 ? '900' : '400',
                  color: '#D90E55',
                },
                // selectedTab === 1 && {fontWeight: '900'},
              ]}>
              Upcoming Events
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor:  '#fff',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: wp(100),
            }}
            // onPress={handleChangeTab2}
            >
            <Text
              style={[
                styles.tabText,
                {
                  textAlign: 'justify',
                  fontWeight: selectedTab === 2 ? '900' : '400',
                  color:  '#D90E55',
                },
                // selectedTab === 2 && {fontWeight: '900'},
              ]}>
              Past Events
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            color: '#6C3082',
            textTransform: 'uppercase',
            fontSize: wp(5),
            letterSpacing: 1
          }}>
          Eliana
        </Text>

        <View style={{marginVertical: hp(1.5)}}>
          <Text
            style={{
              color: '#D90E55',
              fontSize: wp(7),
              
              fontWeight: '500',
            }}>
            GOOGLE
          </Text>
         
          <Image
            source={Design}
            resizeMode="center"
            style={{
              //   marginTop: hp(1),
              height: hp(4),
              aspectRatio: 4 / 1,
              //   alignSelf: 'center',
            }}
          />
        </View>

        <Text style={{color: '#706F6F', textTransform: 'uppercase', fontSize: wp(4)}}>About My Business</Text>
        <Text style={{color: '#706F6F', marginTop: hp(1), fontSize: wp(4)}}>
          sdfgbmcbnfgcbnfdsfbg sv sbjfszbsmvbszkdujcv wsfc sfebskzfweasifewsfbv
          uskfsfkbwesifbcvdfbc usifkcssfvsk ukfvskvc
        </Text>
      </View>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
});

//make this component available to the app
export default DirectoryDetails;
