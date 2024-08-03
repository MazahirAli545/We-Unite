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
// create a component
const Privacy = () => {
  const [detail, setDetail] = useState([]);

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
      <AuthHeader title="PRIVACY POLICY" />

      <ScrollView showsVerticalScrollIndicator={false} style={{marginHorizontal: wp(6), flex: 1}}>
        <RenderHTML
          contentWidth={wp(100)}
          source={{html: detail?.privicy_policy}}
          tagsStyles={tagsStyles}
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
