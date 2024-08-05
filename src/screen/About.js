//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import RenderHTML from 'react-native-render-html';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import {WebView} from 'react-native-webview';

// create a component
const Privacy = () => {
  const [detail, setDetail] = useState([]);

  // const content = detail?.about;
  const content = 'https://weunitewomen.com/about';

  // if (!content) {
  //   return <Text>No content available</Text>;
  // }


  const injectedCSS = `
  <style>
    body {
      font-size: 46px; /* Adjust the font size as needed */
     font-family: 'Poppins', sans-serif;
        font-style: italic;
         color: #706F6F;
         font-weight: 500;
       
    }
  </style>
`;

const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    ${injectedCSS}
  </head>
  <body>
    ${content}
  </body>
</html>
`;


  useEffect(() => {
    getTerm();
  }, []);

  const getTerm = async () => {
    try {
      const response = await makeRequest('app_details');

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
  const tagsStyles = {
    body: {
      color: 'black',
    },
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

      {/* <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: wp(6), }}> */}
        {/* <RenderHTML
          source={{html: detail?.about}}
          tagsStyles={tagsStyles}
          contentWidth={wp(100)}
        /> */}
        {/* <WebView
          source={{html: htmlContent}}
          style={{
            height: hp(100),
            flex: 1,
            
          }}
        /> */}
         <WebView
          source={{uri : content }}
          style={{
            justifyContent: "center",
            height: hp(100),
            // width: wp(50),
            
            // flex: 1,
            
          }}
        />
      {/* </ScrollView> */}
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
