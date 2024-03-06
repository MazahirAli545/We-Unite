//import liraries
import React, {Component, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import AuthHeader from '../component/AuthHeader';

// create a component
const Terms = () => {
  const [detail, setDetail] = useState([])

  const getCountry = async () => {
    try {
      const response = await makeRequest('country');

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
      <AuthHeader title="Terms & Condition" />

      <View style={{marginHorizontal: widthPercentageToDP(6)}}>
        <Text style={{color: '#000'}}>
          {detail.terms_and_condetions}
        </Text>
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
