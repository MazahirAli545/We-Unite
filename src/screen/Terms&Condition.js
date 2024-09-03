//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RenderHTML from 'react-native-render-html';
import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import WebView from 'react-native-webview';
// create a component
const Terms = () => {
  const [detail, setDetail] = useState([]);

  const content = detail?.terms_and_condetions;



  

  // Inject CSS to adjust the font properties and text alignment
  const injectedCSS = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Poppins&display=swap');
      body {
        font-size: 35px; /* Font size */
        font-family: 'Poppins', sans-serif; /* Font family */
        font-weight: 300; /* Font weight */
        line-height: 58px; /* Line height */
        color: #706F6F; /* Text color */
        text-align: justify; /* Text alignment */
         letter-spacing: 0.02em;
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


  const stripHtmlTags = (str) => {
    if (typeof str !== 'string') {
      return '';
    }
    return str.replace(/<[^>]*>/g, '');
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader title="TERMS & CONDITIONS" />

   

<ScrollView showsVerticalScrollIndicator={false}  style={{marginHorizontal: wp(6), flex: 1, height: hp(100)}}>

<WebView
        source={{ html: htmlContent }}
        showsVerticalScrollIndicator={false}
        style={{
          height: hp('88%'),
          
        }}
      />
      </ScrollView>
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
export default Terms;
