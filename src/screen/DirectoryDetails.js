//import liraries
import React, {Component, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import AuthHeader from '../component/AuthHeader';

import PostImage from '../provider/local_Image_Provider/png/Image.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import Facebook from '../provider/local_Image_Provider/png/Facebook.png';
import Instagram from '../provider/local_Image_Provider/png/Instagram.png';
import Linkedin from '../provider/local_Image_Provider/png/Linkedin.png';
import TikTok from '../provider/local_Image_Provider/png/TikTok.png';
import LinearGradient from 'react-native-linear-gradient';

// create a component
const DirectoryDetails = props => {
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
      posted_by: 'Arbaz',
      title: 'shree ram',
      email: 'thepremad@gmail.com',
      website: 'jhytrertyu',
      facebook: 'jhgfrt6yui',
      instagram: 'jhgtfrertyu',
      cetogry: 'Select Categories',
      linkedIn: 'jhgfdertyhjk',
      tiktok: 'jhgftyu',
      description: 'kjhgfrewertyui',
      Offer: '10',
      images: [
        {
          image:
            'https://staging.premad.in/weunite/public/uploads/profile/1709398535_151221209ba30f4acb70e49b7ae03a64cfce993a7.png',
        },
      ],
    },
  ]);

  // const handleRedeem = () => {
  //   props.navigation.navigate('Redeem');
  // };

  const renderImage = ({item}) => {
    return (
      <View
        style={{
          marginTop: hp(3),
          marginRight: wp(4),
        }}>
        <Image
          source={item.image}
          style={{
            height: hp(20),
            width: hp(30),
            borderRadius: wp(5),
            marginBottom: hp(1),
          }}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AuthHeader title="Google" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginHorizontal: wp(6)}}>
          <FlatList
            data={image}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            renderItem={renderImage}
          />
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
                borderColor: '#6C3082',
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
                    textTransform: 'uppercase',
                    fontSize: wp(3.5),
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
                borderColor: '#6C3082',
                borderWidth: 1,
              }}
              // onPress={handleChangeTab2}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    textAlign: 'justify',
                    fontWeight: '400',
                    color: '#D90E55',
                    textTransform: 'uppercase',
                    fontSize: wp(3.5),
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
              fontSize: wp(6),
              marginTop: hp(2),
              letterSpacing: 1,
              fontFamily: 'Lobster-Regular',
            }}>
            {/* Eliana */}
            {category.posted_by}
          </Text>

          <View>
            <Text
              style={{
                color: '#D90E55',
                fontSize: wp(8),
                fontWeight: '500',
              }}>
              Google {category.title}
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
              letterSpacing: 1,
            }}>
            About My Business
          </Text>
          <Text
            style={{color: '#706F6F', marginVertical: hp(1), fontSize: wp(4)}}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam,
            purus sit amet luctus venenatis, lectus magna fringilla urna,
            porttitor rhoncus dolor purus non enim praesent elementum facilisis
            leo, vel Lorem ipsum dolor sit amet, consectetur adipiscing elit ut
            aliquam.
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              marginVertical: hp(3),
              justifyContent: 'space-around',
              width: '70%',
            }}>
            <TouchableOpacity>
              <Image source={Facebook} style={{height: hp(6), width: hp(6)}} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={Instagram} style={{height: hp(6), width: hp(6)}} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={Linkedin} style={{height: hp(6), width: hp(6)}} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={TikTok} style={{height: hp(6), width: hp(6)}} />
            </TouchableOpacity>
          </View>

          <View
            style={{
              borderWidth: 1,
              paddingHorizontal: wp(5),
              paddingVertical: hp(1),
              marginTop: hp(2),
              borderRadius: wp(100),
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginVertical: hp(2),
            }}>
            <View>
              <Text style={{color: '#6C3082'}}>WE OFFER YOU:</Text>
              <Text>20% OFF ON FESTIVE</Text>
            </View>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#701750', '#D80D54']}
              style={{
                borderRadius: wp(100),
              }}>
              <TouchableOpacity
                // onPress={handleRedeem}
                style={{
                  alignItems: 'center',
                  flex: 1,
                  paddingHorizontal: wp(3),
                  // borderWidth: 1,
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#fff', fontSize: wp(3.5)}}>
                  REDEEM OFFER
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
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
