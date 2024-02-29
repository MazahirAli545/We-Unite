//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import MainHeader from '../component/MainHeader';

//images
import backgroundDesign_1 from '../provider/local_Image_Provider/png/backgroundDesign_1.png';
import {HomeDesignSVG} from '../provider/local_Image_Provider/svg/HomeDesignSVG';
import PostImage from '../provider/local_Image_Provider/png/Image.png';
import businessProfile from '../provider/local_Image_Provider/png/businessProfile.png';
import Design_2 from '../provider/local_Image_Provider/png/Design_2.png';
import Design_3 from '../provider/local_Image_Provider/png/Design_3.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import globe from '../provider/local_Image_Provider/png/globe.png';
import profilePhoto from '../provider/local_Image_Provider/png/profilePhoto.png';

import FooterComponent from '../component/FooterComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import { makeRequest } from '../api/ApiInfo';

// create a component
const HomeScreen = () => {
  const [category, setCategory] = useState([
    {
      key: 1,
      title: 'food',
    },
    {
      key: 2,
      title: 'About',
    },
    {
      key: 3,
      title: 'Night',
    },
    {
      key: 4,
      title: 'Cloths',
    },
    {
      key: 5,
      title: 'food',
    },
    {
      key: 6,
      title: 'food',
    },
  ]);

  const [profile, setProfile] = useState([]);

  useEffect(() => {
    getDetail();
    getBusinessCategory();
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

    const getBusinessCategory = async () => {
      try {
        //   setLoader(true);
        const response = await makeRequest('category');

        if (response) {
          const {Status, Data} = response;

          if (Status === true) {
            setCategory(Data);
          }
        }
        //   setLoader(false);
      } catch (error) {
        //   setLoader(false);
        console.log(error.message);
      }
    };

  const categoryItem = ({item}) => {
    return (
      <View style={{marginHorizontal: wp(2)}}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#F1E8ED', '#FBE7EE']}
          style={{borderRadius: wp(6)}}>
          <TouchableOpacity
            style={{
              paddingVertical: hp(2),
              height: hp(10),
              width: hp(10),
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              style={{
                height: hp(4),
                aspectRatio: 1 / 1,
                borderWidth: 1,
              }}>
                <Image
              source={businessProfile}
              style={{height: hp(4), width: hp(4),alignSelf: 'center'}}
            />
              </View>
            <Text style={{color: '#706F6F'}}>{item.name}</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  };

  const postItem = ({item}) => {
    return (
      <View style={{alignSelf: 'center', marginHorizontal: hp(2)}}>
        <Image
          source={homePostCard}
          style={{
            height: hp(60),
            width: wp(90),
            // aspectRatio: 1 / 1,
            marginVertical: hp(1),
            borderRadius: wp(4),
          }}
        />
        <View
          style={{
            position: 'absolute',
            marginTop: hp(4),
            marginHorizontal: wp(3),
            // borderWidth: 1,
            alignSelf: 'center',
          }}>
          <Text style={{color: '#fff', fontSize: wp(4.5), fontWeight: '500'}}>
            12 June 2011
          </Text>
          <Image
            source={PostImage}
            style={{
              height: hp(38),
              aspectRatio: 1 / 1,
              alignSelf: 'center',
              marginVertical: hp(2),
              borderRadius: wp(3),
            }}
          />
          <Text
            style={{
              color: '#fff',
              alignSelf: 'center',
              textAlign: 'center',
            }}>
            WeUnite is devoted to creating a welcoming space, uniting women
            across diverse backgrounds and industries to uplift and empower each
            other...
          </Text>
        </View>
      </View>
    );
  };



  return (
    <SafeAreaView style={styles.container}>
      {/* <MainHeader /> */}
      <Image
        source={backgroundDesign_1}
        style={{height: hp(25), aspectRatio: 1 / 1, alignSelf: 'flex-end'}}
      />
      {/* Header.... */}
      <View
        style={{
          position: 'absolute',
          flex: 1,
          width: '100%',
          paddingVertical: hp(2),
        }}>
        <View
          style={{
            paddingHorizontal: hp(3),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{color: '#D60B52', fontSize: wp(4.5), fontWeight: '500', fontStyle: 'italic'}}>
            Hey {profile.first_name}, how are you?
          </Text>

          <View style={{flexDirection: 'row'}}>
            {profile.image === null ? (
              <Image
                source={businessProfile}
                style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
              />
            ) : (
              <Image
                source={{uri: profile.image}}
                style={{height: hp(6), width: hp(6), borderRadius: wp(100)}}
              />
            )}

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

      <ScrollView style={{marginTop: hp(-12)}}>
        <View
          style={{
            marginHorizontal: wp(4),
          }}>
          <Text
            style={{
              color: 'rgba(214, 11, 82, 1)',
              fontSize: wp(5),
              letterSpacing: 2,
              alignSelf: 'center',
            }}>
            WE ARE WeUNITE
          </Text>
          <Text
            style={{
              marginTop: hp(2),
              color: '#828282',
              textAlign: 'center',
              fontStyle: 'italic',
              alignSelf: 'center',
            }}>
            WeUnite is devoted to creating a welcoming space, uniting women
            across diverse backgrounds and industries to uplift and empower each
            other...
          </Text>
          <Image
            source={Design_2}
            resizeMode="center"
            style={{width: '60%', marginVertical: hp(2), alignSelf: 'center'}}
          />

          {/* category */}
          <FlatList
            data={category}
            renderItem={categoryItem}
            horizontal={true}
            keyExtractor={item => item.key}
            style={{marginBottom: hp(2)}}
          />

          {/* post */}
          <FlatList
            data={category}
            renderItem={postItem}
            // horizontal={true}
            keyExtractor={item => item.key}
            style={{marginVertical: hp(2)}}
          />

          {/* <View style={{alignSelf: 'center', marginHorizontal: hp(2)}}>
          
          <Image
            source={homePostCard}
            style={{
              height: hp(60),
              width: wp(90),
              // aspectRatio: 1 / 1,
              marginVertical: hp(1),
              borderRadius: wp(4),
            }}
          />
          <View
            style={{
              position: 'absolute',
              marginTop: hp(2),
              marginHorizontal: wp(3),
              borderWidth: 1,
            }}>
            <Text style={{color: '#fff', fontSize: wp(4.5), fontWeight: '500'}}>
              12 June 2011
            </Text>
            <Image
              source={PostImage}
              style={{
                height: hp(30),
                aspectRatio: 1 / 1,
                alignSelf: 'center',
                marginVertical: hp(2),
                borderRadius: wp(3),
              }}
            />
            <Text
              style={{
                color: '#fff',
                alignSelf: 'center',
                textAlign: 'center',
              }}>
              WeUnite is devoted to creating a welcoming space, uniting women
              across diverse backgrounds and industries to uplift and empower
              each other...
            </Text>
          </View>
        </View> */}
        </View>
      </ScrollView>
      <FooterComponent title="Home" />
    </SafeAreaView>

    // <ImageBackground
    //   source={BackgroundImage_2}
    //   resizeMode="cover"
    //   style={styles.container}>
    //   <AuthHeader title="Home" />
    //   <View style={{marginHorizontal: wp(4), alignItems: 'center'}}>
    //     <Text
    //       style={{
    //         color: 'rgba(214, 11, 82, 1)',
    //         fontSize: wp(5),
    //         letterSpacing: 2,
    //       }}>
    //       WE ARE WeUNITE
    //     </Text>
    //     <Text
    //       style={{
    //         marginTop: hp(2),
    //         color: 'rgba(130, 130, 130, 1)',
    //         textAlign: 'center',
    //         fontStyle: 'italic',
    //       }}>
    //       WeUnite is devoted to creating a welcoming space, uniting women across
    //       diverse backgrounds and industries to uplift and empower each other...
    //     </Text>
    //     <Image
    //       source={Design_2}
    //       resizeMode="center"
    //       style={{width: '60%', marginVertical: hp(2)}}
    //     />

    //     <FlatList
    //       data={category}
    //       renderItem={categoryItem}
    //       horizontal={true}
    //       keyExtractor={item => item.key}
    //       style={{marginBottom: hp(2)}}
    //     />

    //     <View style={{alignSelf: 'center', marginHorizontal: hp(4)}}>
    //       {/* <ImageBackground
    //         source={homePostCard}
    //         // resizeMode="contain"
    //         style={{width: wp(80), height: hp(40), }}></ImageBackground> */}
    //       <Image
    //         source={homePostCard}
    //         resizeMode="contain"
    //         style={{height: hp(50), aspectRatio: 1 / 1, marginVertical: hp(1)}}
    //       />
    //       <View style={{position: 'absolute'}}>
    //         <Text style={{color: '#000'}}>12 June</Text>
    //       </View>
    //     </View>
    //   </View>
    //   <FooterComponent title="Home" />
    // </ImageBackground>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

//make this component available to the app
export default HomeScreen;
