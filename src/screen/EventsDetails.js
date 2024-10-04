//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

import AuthHeader from '../component/AuthHeader';

import PostImage from '../provider/local_Image_Provider/png/Image.png';
import homePostCard from '../provider/local_Image_Provider/png/homePostCard.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import RenderHtml from 'react-native-render-html';
import {makeRequest} from '../api/ApiInfo';
import AppLoader from '../component/AppLoader';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import pin from '../provider/local_Image_Provider/png/pin.png';

// create a component
const EventsDetails = props => {
  const id = props.route?.params?.id;
  const [Events, setEvents] = useState([]);
  console.log('ee', Events);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    getEvent();
  }, []);

  const getEvent = async () => {
    setLoader(true);
    try {
      const response = await makeRequest(`event_detail?id=${id}`);

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setEvents(Data);
          setLoader(false);
        }
      }
      setLoader(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  const tagsStyles = {
    body: {
      // fontFamily: 'Poppins-Regular',
      color: '#706F6F',
      // padding: 10,
    
    },
    // h: {
    //   color: '#6C3082',
    //   textAlign: "Left",
    //   fontSize: 24,

    //   // marginBottom: 20,
      
    // },
    // h2: {
    //   color: '#D60B52',
    //   fontSize: 20,
    //   marginBottom: 15,
    // },
    p: {
      fontSize: 16,
      lineHeight: 22,
      marginBottom: 15,
      color: '#706F6F',
      textAlign: 'justify'
      
    },
    // a: {
    //   color: '#1E90FF',
    //   textDecoration: 'none',
    // },
  };

  
  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="Event Details" />
      <AppLoader loading={loader} />
      <ScrollView showsVerticalScrollIndicator={false}>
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
              source={{uri: Events?.images}}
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
                  // paddingVertical: hp(3),
                  // paddingHorizontal: wp(4),
                  alignSelf: 'center',
                  justifyContent: 'center',
                  height: hp(9),
                  // paddingHorizontal: wp(4),
                  width: wp(15),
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
                  {Events?.month}
                  {/* {category.date.length > 6 ? category.date.slice(3, 7) : category.date}{' '} */}
                  {'\n'}
                  <Text>
                    {Events?.new_date}
                    {/* {category.date.length > 6 ? category.date.slice(0, 3) : category.date} */}
                  </Text>
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{marginHorizontal: wp(6)}}>
          <Text
            style={{
              color: '#6C3082',
              textTransform: 'uppercase',
              fontSize: wp(5),
              letterSpacing: 1,
            }}>
            {Events?.month} {Events?.new_date},{' '}
            {Events?.date?.length > 6
              ? Events?.date?.slice(0, 4)
              : Events?.date}
            ,{' '}
            {/* {Events?.time?.length > 6
              ? Events?.time?.slice(0, 5)
              : Events?.time} */}
            {Events?.time} Onwards
          </Text>

          <View style={{marginVertical: hp(1.5)}}>
            <Text
              style={{
                color: '#D90E55',
                fontSize: wp(6),
                marginTop: wp(2),
                fontWeight: '500',
                fontFamily: 'Lobster-Regular',
                // fontFamily: 'Poppins-Regular',
              }}>
              {Events?.name}
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
                    source={pin}
                    style={{width: hp(2), aspectRatio: 1 / 1}}
                  />
            <Text style={{color: '#8F959D', fontStyle: 'italic', marginLeft: wp(1)}}>
              {Events?.location}
            </Text>
            </View>
            <Image
              source={Design}
              resizeMode="contain"
              style={{
                height: hp(4),
                aspectRatio: 4 / 1,
              }}
            />
          </View>

          <Text
            style={{
              color: '#706F6F',
              textTransform: 'uppercase',
              fontSize: wp(4),
              fontFamily: 'Poppins-Regular',
              // fontFamily: 'Poppins-SemiBold',
            }}>
            Description
          </Text>
          <RenderHtml
            contentWidth={wp(100)}
            source={{html: Events?.discription}}
            tagsStyles={tagsStyles}
          />
        </View>
      </ScrollView>
      <FooterComponent title="Events" />
    </SafeAreaView>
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
export default EventsDetails;
