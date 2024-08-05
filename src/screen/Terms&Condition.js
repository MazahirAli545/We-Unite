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

      {/* <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginHorizontal: wp(6), flex: 1}}>
        <RenderHTML
          source={{html: detail?.terms_and_condetions}}
          contentWidth={wp(100)}
          tagsStyles={tagsStyles}
        />
      </ScrollView> */}

<ScrollView showsVerticalScrollIndicator={false}  style={{marginHorizontal: wp(6), flex: 1, height: hp(100)}}>
         <Text style={{lineHeight: hp(3.4), color: "#706F6F", fontFamily: "Poppins-Regular",   fontWeight: '200', marginVertical: hp(2)}}>{stripHtmlTags(content)}</Text>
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
