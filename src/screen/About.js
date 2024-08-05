//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import RenderHTML from 'react-native-render-html';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import {WebView} from 'react-native-webview';
import saharImage from '../provider/local_Image_Provider/png/saharImage.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import GroupImage from '../provider/local_Image_Provider/png/GroupImage.png';

// create a component
const Privacy = () => {
  const [detail, setDetail] = useState([]);

  const content1 = detail?.about;
  const content2 = detail?.empower_technology;
  const content3 = detail?.how_it_starts;
  const content5 = detail?.vision;
  // console.log('33333333', content);
  // const content = 'https://weunitewomen.com/about';

  // if (!content) {
  //   return <Text>No content available</Text>;
  // }

  useEffect(() => {
    getTerm();
  }, []);

  const getTerm = async () => {
    try {
      const response = await makeRequest('app_details');

      // console.log('2323232', response)
      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setDetail(Data);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const stripHtmlTags = str => {
    if (typeof str !== 'string') {
      return '';
    }
    return str.replace(/<[^>]*>/g, '');
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="WE UNITE" />

      <View
        style={{
          alignSelf: 'center',
        }}>
        <Text
          style={{
            color: '#D60B52',
            fontSize: wp(5.7),
            fontWeight: '500',
            // fontStyle: 'italic',
            fontFamily: 'Lobster-Regular',
            textAlign: 'center',
          }}>
          Where creativity, business and {'\n'} unique visions meet
        </Text>

        <Text
          style={{
            color: '#979797',
            fontSize: wp(3.3),
            fontWeight: '300',
            // fontStyle: 'italic',
            fontFamily: 'Poppins-Regular',
            textAlign: 'center',
            marginTop: hp(2),
          }}>
          Lorem ipsum dolor sit amet, consectetur{'\n'}adipiscing elit, sed do
          eiusmod tempor incididunt{'\n'}ut labore et dolore magna
        </Text>
      </View>
    

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: wp(6), flex: 1, height: hp(100)}}>

<View
        style={{
          alignSelf: 'center',
        }}>
        <Text
          style={{
            color: '#D60B52',
            fontSize: wp(5.7),
            fontWeight: '500',
            // fontStyle: 'italic',
            fontFamily: 'Lobster-Regular',
            textAlign: 'center',
          }}>
          Where creativity, business and {'\n'} unique visions meet
        </Text>

        <Text
          style={{
            color: '#979797',
            fontSize: wp(3.3),
            fontWeight: '300',
            // fontStyle: 'italic',
            fontFamily: 'Poppins-Regular',
            textAlign: 'center',
            marginTop: hp(2),
          }}>
          Lorem ipsum dolor sit amet, consectetur{'\n'}adipiscing elit, sed do
          eiusmod tempor incididunt{'\n'}ut labore et dolore magna
        </Text>
      </View>

      
            <View
        style={{
          alignSelf: 'center',
          marginTop: hp(6),
          justifyContent: 'center',
        }}>
        <Image
          source={saharImage}
          style={{height: hp(20), aspectRatio: 1 / 1, alignSelf: 'center'}}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
          }}>
          About We Unite
        </Text>
        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(1),
            height: hp(1.95),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />
      </View>
        <Text
          style={{
            lineHeight: hp(3.4),
            fontFamily: 'Poppins-Regular',
            fontWeight: '200',
            marginTop: hp(3),
            color: '#706F6F',
          }}>
          {stripHtmlTags(content1)}
        </Text>

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <Image source={GroupImage} style={{height: hp(30), aspectRatio: 1/.68,  marginTop: hp(7), alignSelf: "center"}}/>
   
        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
          }}>
       Mission & Vision
        </Text>
        <Image
          source={Design}
          resizeMode="contain"
          style={{
            marginTop: hp(1),
            height: hp(1.95),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

      </ScrollView>

      <FooterComponent title="Home" />
    </SafeAreaView>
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
export default Privacy;
