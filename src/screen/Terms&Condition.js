//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RenderHTML from "react-native-render-html";
import AuthHeader from '../component/AuthHeader';
import { makeRequest } from '../api/ApiInfo';

// create a component
const Terms = () => {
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
      <AuthHeader title="TERMS & CONDITIONS" />

      <View style={{marginHorizontal: wp(6), flex: 1}}>
        <RenderHTML source={{html : detail?.terms_and_condetions}} contentWidth={wp(100)} />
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
export default Terms;
