//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AuthHeader from '../component/AuthHeader';
import { makeRequest } from '../api/ApiInfo';
import RenderHTML from 'react-native-render-html';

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

  return (
    <View style={styles.container}>
      <AuthHeader title="PRIVACY POLICY" />

      <View style={{marginHorizontal: wp(6), flex: 1}}>
        <RenderHTML contentWidth={wp(100)} source={{html : detail?.privicy_policy}} />
      </View>
    </View>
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
