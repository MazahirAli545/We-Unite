//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import RenderHTML from 'react-native-render-html';
import {SafeAreaView} from 'react-native-safe-area-context';
import FooterComponent from '../component/FooterComponent';
import WebView from 'react-native-webview';
// create a component
const Privacy = () => {
  const [detail, setDetail] = useState([]);

  const content = detail?.privicy_policy;

  // Inject CSS to adjust the font properties and text alignment
  const injectedCSS = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Poppins&display=swap');
      body {
       font-size: 35px; /* Font size */
        font-family: 'Poppins', sans-serif; /* Font family */
        font-weight: 300; /* Font weight */ line-height: 58px; /* Line height */
        color: #706F6F; /* Text color */
        text-align: justify; /* Text alignment */
         letter-spacing: 0.02em;
          line-height: 58px;
      }
        h1, h2, h3, h4, h5, h6 {
        font-family: 'Poppins', sans-serif; /* Font family for headers */
        color: #6C3082; /* Text color for headers */
       letter-spacing: 0.15em;
        text-transform: uppercase;
       font-weight: 400;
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

  // const stripHtmlTags = (str) => {
  //   if (typeof str !== 'string') {
  //     return '';
  //   }
  //   return str.replace(/<[^>]*>/g, '');
  // };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="PRIVACY POLICY" />

      <View style={{flex: 1}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{marginHorizontal: wp(6)}}>
          <WebView
            source={{html: htmlContent}}
            showsVerticalScrollIndicator={false}
            style={{
              height: hp('78%'),
            }}
          />
        </ScrollView>
      </View>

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
