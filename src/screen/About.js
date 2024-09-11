//import liraries
import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import {WebView} from 'react-native-webview';
import saharImage from '../provider/local_Image_Provider/png/saharImage.png';
import Design from '../provider/local_Image_Provider/png/Design.png';
import GroupImage from '../provider/local_Image_Provider/png/GroupImage.png';
import GirlPower from '../provider/local_Image_Provider/png/GirlPower.png';
import GroupofGirls from '../provider/local_Image_Provider/png/GroupofGirls.png';
import RenderHtml from 'react-native-render-html';
import {ColorProperties} from 'react-native-reanimated/lib/typescript/Colors';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {color, fonts} from '@rneui/base';

// create a component
const Privacy = () => {
  const {width} = Dimensions.get('window');

  const [detail, setDetail] = useState([]);

  const content1 = detail?.about;
  const content2 = detail?.empower_technology;
  const content3 = detail?.how_it_starts;
  const content4 = detail?.vision;

  console.log('wwewewewewe', detail);
  // console.log('33333333', content);
  // const content = 'https://weunitewomen.com/about';

  // if (!content) {
  //   return <Text>No content available</Text>;
  // }

  //   const injectedCSS = `
  //   <style>
  //     @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400&display=swap');
  //     body {
  //       font-size: 12px; /* Font size */
  //       font-family: 'Poppins', sans-serif; /* Font family */
  //       font-weight: 400; /* Font weight */
  //       line-height: 58px; /* Line height */
  //       color: #706F6F; /* Text color */
  //       text-align : center
  //        letter-spacing: 0.02em;
  //     }
  //       h1, h2, h3, h4, h5, h6 {
  //       font-family: 'Poppins', sans-serif; /* Font family for headers */
  //       color: #6C3082; /* Text color for headers */
  //      letter-spacing: 0.15em;
  //      text-align: center;
  //      font-size: 62px;
  //      margin-top: 70px;

  //     }

  //   </style>
  // `;

  // const htmlContent = `
  //   <!DOCTYPE html>
  //   <html>
  //     <head>
  //       ${injectedCSS}
  //     </head>
  //     <body>
  //       ${content3}
  //     </body>
  //   </html>
  // `;

  // const htmlContent1 = `
  //   <!DOCTYPE html>
  //   <html>
  //     <head>
  //       ${injectedCSS}
  //     </head>
  //     <body>
  //       ${content1}
  //     </body>
  //   </html>
  // `;

  // const htmlContent2 = `
  //   <!DOCTYPE html>
  //   <html>
  //     <head>
  //       ${injectedCSS}
  //     </head>
  //     <body>
  //       ${content2}
  //     </body>
  //   </html>
  // `;

  // const htmlContent3 = `
  //   <!DOCTYPE html>
  //   <html>
  //     <head>
  //       ${injectedCSS}
  //     </head>
  //     <body>
  //       ${content5}
  //     </body>
  //   </html>
  // `;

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

  // const tagsStyles = {
  //   h1: {
  //     fontSize: 24,
  //     // color: 'blue',
  //     textAlign: 'center',
  //   },
  //   p: {
  //     fontSize: 16,
  //     // color: 'black',
  //     margin: 10,
  //     // color: "#706F6F"

  //   },
  //   strong: {
  //     fontWeight: 'bold',
  //   },
  // };

  const tagsStyles = {
    body: {
      // fontFamily: 'Poppins-Regular',
      color: '#706F6F',
      padding: 10,
    },
    h3: {
      color: '#6C3082',
      textAlign: 'Left',
      fontSize: 24,

      // marginBottom: 20,
    },
    // h2: {
    //   color: '#D60B52',
    //   fontSize: 20,
    //   marginBottom: 15,
    // },
    p: {
      fontSize: 16,
      lineHeight: 24,
      marginBottom: 15,
      color: '#706F6F',
      textAlign: 'justify',
    },
    // a: {
    //   color: '#1E90FF',
    //   textDecoration: 'none',
    // },
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="WE UNITE" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: wp(3), flex: 1, height: hp(100)}}>
        {/* <View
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
      </View> */}

        <View
          style={{
            alignSelf: 'center',
            marginTop: hp(4),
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
        {/* <Text
          style={{
            lineHeight: hp(3.4),
            fontFamily: 'Poppins-Regular',
            fontWeight: '200',
            marginTop: hp(3),
            color: '#706F6F',
          }}>
          {stripHtmlTags(content1)}
        </Text> */}

        <View style={{flex: 1}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <RenderHtml
              contentWidth={width}
              source={{html: content1}}
              tagsStyles={tagsStyles}
            />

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
          </ScrollView>
        </View>

        <Image
          source={GroupImage}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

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

        {/* <ScrollView showsVerticalScrollIndicator={false}  style={{marginHorizontal: wp(6), }}>
<View style={{flex:1}}> */}

        <View style={{flex: 1}}>
          <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
            {/* <WebView
        source={{ html: htmlContent }}
        showsVerticalScrollIndicator={false}
        style={{
          height: hp('75%'),
          
        }}
      /> */}

            <RenderHtml
              contentWidth={width}
              source={{html: content3}}
              tagsStyles={tagsStyles}
            />

            <Image
              source={Design}
              resizeMode="contain"
              style={{
                // marginTop: hp(2),
                height: hp(3.2),
                aspectRatio: 7.5 / 1,
                alignSelf: 'center',

                //   tintColor: title === 'Profile' ? '#fff' : null,
              }}
            />
          </ScrollView>
        </View>
        {/* 
       </View>
      </ScrollView> */}

        <Image
          source={GirlPower}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
            textAlign: 'center',
          }}>
          What Makes We Unite Empowerment Stand Out?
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
        <RenderHtml
          contentWidth={width}
          source={{html: content4}}
          tagsStyles={tagsStyles}
        />

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            // marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
          }}
        />

        <Image
          source={GroupofGirls}
          style={{
            height: hp(33),
            width: wp(100),
            marginTop: hp(7),
            alignSelf: 'center',
          }}
        />

        <Text
          style={{
            fontSize: hp(3.5),
            fontFamily: 'Lobster-Regular',
            color: '#6C3082',
            alignSelf: 'center',
            marginTop: hp(2.5),
            textAlign: 'center',
            // letterSpacing: hp(0.2),
          }}>
          Empowerment Through Technology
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

        <RenderHtml
          contentWidth={width}
          source={{html: content2}}
          tagsStyles={tagsStyles}
        />

        <Image
          source={Design}
          resizeMode="contain"
          style={{
            // marginTop: hp(2),
            height: hp(3.2),
            aspectRatio: 7.5 / 1,
            alignSelf: 'center',
            //   tintColor: title === 'Profile' ? '#fff' : null,
            marginBottom: hp(3),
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

///////////////////////////////////////////////////////////////
