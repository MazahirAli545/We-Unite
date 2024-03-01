//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AuthHeader from '../component/AuthHeader';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// create a component
const Terms = () => {
    return (
        <View style={styles.container}>
            <AuthHeader title='Terms & Condition' />

            <View style={{marginHorizontal: widthPercentageToDP(6)}}>
                <Text style={{color: '#000'}}>
                    asdfghjklqwertyuiozxcvbnmdfghrtgh zsdfghn cfghjkmnzxsdfghnbv  sertygfdsfgbnm  zasdfgfdfcvb 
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
