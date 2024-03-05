//import liraries
import React, {Component, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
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
  const [image, setImage] = useState([
    {
      image: PostImage,
    },
    {
      image: PostImage,
    },
    {
      image: PostImage,
    },
    {
      image: PostImage,
    },
  ]);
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

  const renderImage = ({item}) => {
    return (
      <View
        style={{
          // position: 'absolute',
          marginTop: hp(3),
          marginLeft: wp(7),
          // marginHorizontal: wp(3),
        }}>
        <Image
          source={item.image}
          style={{
            height: hp(20),
            width: hp(30),
            borderRadius: wp(3),
          }}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AuthHeader title="Google" />

      <View style={{marginHorizontal: wp(6)}}>
        <FlatList data={image} horizontal={true} renderItem={renderImage} />
        <View
          style={{
            paddingVertical: hp(3),
            flexDirection: 'row',
            marginHorizontal: wp(6),
          }}>
          <TouchableOpacity
            style={{
              paddingVertical: hp(2),
              backgroundColor: '#fff',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: wp(100),
              borderColor: '#000',
              borderWidth: 1,
              marginRight: hp(2),
            }}
            // onPress={handleChangeTab}
          >
            <Text
              style={[
                styles.tabText,
                {
                  textAlign: 'justify',
                  fontWeight: '400',
                  color: '#D90E55',
                },
                // selectedTab === 1 && {fontWeight: '900'},
              ]}>
              website
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: '#fff',
              flex: 1,
              paddingVertical: hp(2),
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: wp(100), 
              borderColor: '#000',
              borderWidth: 1
            }}
            // onPress={handleChangeTab2}
          >
            <Text
              style={[
                styles.tabText,
                {
                  textAlign: 'justify',
                  fontWeight: '900',
                  color: '#6C3082',
                },
                // selectedTab === 2 && {fontWeight: '900'},
              ]}>
              Email
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            color: '#6C3082',
            textTransform: 'uppercase',
            fontSize: wp(5),
            marginTop: hp(2),
            letterSpacing: 1,
          }}>
          Eliana
        </Text>

        <View style={{marginVertical: hp(1)}}>
          <Text
            style={{
              color: '#D90E55',
              fontSize: wp(8),
              fontWeight: '500',
            }}>
            Google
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

        <Text
          style={{
            color: '#706F6F',
            textTransform: 'uppercase',
            fontSize: wp(4),
          }}>
          Description
        </Text>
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
