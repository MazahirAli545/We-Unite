//import liraries
import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ImageBackground, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';

//images
import profileBackground from '../provider/local_Image_Provider/png/profileBackground.png';
import redeem from '../provider/local_Image_Provider/png/redeem.png';

import AuthHeader from '../component/AuthHeader';
import {makeRequest} from '../api/ApiInfo';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {SafeAreaView} from 'react-native-safe-area-context';

// create a component
const RedeemScreen = props => {
  const [code, setode] = useState([]);
  const [loading, setLoading] = useState(true);

  const directory = props.route?.params?.directory;
  console.log('name', directory);

  useEffect(() => {
    getCode();
  }, []);

  const getCode = async () => {
    try {
      setLoading(true);
      const response = await makeRequest('genrate_code');

      if (response) {
        const {Status, Data} = response;

        if (Status === true) {
          setode(Data);
        }
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  return loading ? (
    <View style={{marginHorizontal: wp(4), marginVertical: hp(2), flex: 1}}>
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        style={{width: '100%', height: hp(5), marginVertical: hp(2)}}
        autoRun={true}
        visible={false}
      />

      <View style={{justifyContent: 'center', flex: 1, alignItems: 'center'}}>
        <ShimmerPlaceholder
          LinearGradient={LinearGradient}
          style={{
            width: '80%',
            height: hp(50),
            marginVertical: hp(2),
            borderRadius: wp(4),
          }}
          autoRun={true}
          visible={false}
        />
      </View>
    </View>
  ) : (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground
        source={profileBackground}
        resizeMode="cover"
        style={styles.container}>
        <AuthHeader title="Profile" />
        <Text
          style={{
            color: '#fff',
            alignSelf: 'center',
            fontSize: wp(6),
            position: 'absolute',
            marginVertical: hp(2),
            textTransform: 'uppercase',
          }}>
          Redeem offer
        </Text>
        <View style={{justifyContent: 'center', flex: 1, alignItems: 'center'}}>
          <View
            style={{
              justifyContent: 'center',
              backgroundColor: '#F9F9F9',
              marginHorizontal: wp(15),
              elevation: 5,
              padding: hp(3),
              borderRadius: wp(4),
            }}>
            <View style={{alignItems: 'center'}}>
              <Image
                source={redeem}
                style={{height: hp(25), width: hp(35), alignSelf: 'center'}}
              />
              <Text
                style={{
                  color: '#D90E55',
                  fontSize: wp(6),
                  marginTop: wp(12),
                  fontWeight: '500',
                  fontFamily: 'Lobster-Regular',
                  textAlign: 'center',
                }}>
                {directory?.title}
              </Text>
              <Text
                style={{
                  color: '#D90E55',
                  fontSize: wp(4),
                  marginTop: wp(2),
                  textAlign: 'center',
                }}>
                {directory?.Offer}
              </Text>
              <Text
                style={{
                  color: '#6C3082',
                  fontSize: wp(4),
                  marginTop: wp(3),
                  fontWeight: '500',
                }}>
                {code}
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    // flexDirection: 'column-reverse'
  },
});

//make this component available to the app
export default RedeemScreen;
